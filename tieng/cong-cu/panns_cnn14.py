"""PANNs Cnn14_DecisionLevelMax tự dựng bằng torch (không cần gói panns_inference / torchlibrosa, không tải gì).
Nạp thẳng trọng số Cnn14_DecisionLevelMax_mAP=0.385.pth (trong đó có sẵn lõi STFT + bộ lọc mel).
Kiến trúc chép theo mã gốc của Kong et al. 2020 (MIT). Vào: tiếng mono 32 kHz. Ra: xác suất 527 nhãn AudioSet mỗi 10 ms."""
import csv
import os
from pathlib import Path
import numpy as np
import torch
import torch.nn as nn
import torch.nn.functional as F

# trọng số PANNs (~330 MB, không đi theo bộ): biến KIEU_MO_HINH, mặc định tieng\\mo-hinh\\ cạnh công cụ. Chỉ phần ĐO kênh mẫu dùng; dựng video không cần.
MO_HINH = Path(os.environ.get("KIEU_MO_HINH") or Path(__file__).resolve().parent.parent / "mo-hinh")
SR = 32000


class _STFT(nn.Module):
    def __init__(self):
        super().__init__()
        self.conv_real = nn.Conv1d(1, 513, 1024, stride=320, bias=False)
        self.conv_imag = nn.Conv1d(1, 513, 1024, stride=320, bias=False)


class _Spec(nn.Module):
    def __init__(self):
        super().__init__()
        self.stft = _STFT()

    def forward(self, x):                       # x (B, L)
        x = F.pad(x[:, None, :], (512, 512), mode="reflect")
        r, i = self.stft.conv_real(x), self.stft.conv_imag(x)      # (B, 513, T)
        return (r ** 2 + i ** 2).transpose(1, 2)[:, None]           # (B, 1, T, 513)


class _Mel(nn.Module):
    def __init__(self):
        super().__init__()
        self.melW = nn.Parameter(torch.zeros(513, 64))

    def forward(self, x):
        m = torch.matmul(x, self.melW)
        return 10.0 * torch.log10(torch.clamp(m, min=1e-10))


class _Block(nn.Module):
    def __init__(self, i, o):
        super().__init__()
        self.conv1 = nn.Conv2d(i, o, 3, padding=1, bias=False)
        self.conv2 = nn.Conv2d(o, o, 3, padding=1, bias=False)
        self.bn1 = nn.BatchNorm2d(o)
        self.bn2 = nn.BatchNorm2d(o)

    def forward(self, x, pool):
        x = F.relu(self.bn1(self.conv1(x)))
        x = F.relu(self.bn2(self.conv2(x)))
        return F.avg_pool2d(x, pool)


class Cnn14DLM(nn.Module):
    def __init__(self):
        super().__init__()
        self.spectrogram_extractor = _Spec()
        self.logmel_extractor = _Mel()
        self.bn0 = nn.BatchNorm2d(64)
        ch = [1, 64, 128, 256, 512, 1024, 2048]
        for k in range(6):
            setattr(self, f"conv_block{k + 1}", _Block(ch[k], ch[k + 1]))
        self.fc1 = nn.Linear(2048, 2048)
        self.fc_audioset = nn.Linear(2048, 527)

    def forward(self, wav):
        x = self.logmel_extractor(self.spectrogram_extractor(wav))     # (B,1,T,64)
        T = x.shape[2]
        x = self.bn0(x.transpose(1, 3)).transpose(1, 3)
        for k in range(1, 6):
            x = getattr(self, f"conv_block{k}")(x, (2, 2))
        x = self.conv_block6(x, (1, 1))
        x = x.mean(3)                                                    # (B,2048,T/32)
        x = F.max_pool1d(x, 3, 1, 1) + F.avg_pool1d(x, 3, 1, 1)
        x = F.relu(self.fc1(x.transpose(1, 2)))
        seg = torch.sigmoid(self.fc_audioset(x))                          # (B,T/32,527)
        fw = seg.repeat_interleave(32, dim=1)
        if fw.shape[1] < T:
            fw = torch.cat([fw, fw[:, -1:].repeat(1, T - fw.shape[1], 1)], 1)
        return fw[:, :T]                                                  # 10 ms / khung


def nap(device=None):
    device = device or ("cuda" if torch.cuda.is_available() else "cpu")
    m = Cnn14DLM()
    if not (MO_HINH / "Cnn14_DecisionLevelMax_mAP=0.385.pth").is_file():
        raise SystemExit(f"Thiếu trọng số PANNs ở {MO_HINH} — đặt biến KIEU_MO_HINH trỏ thư mục có Cnn14_DecisionLevelMax_mAP=0.385.pth + class_labels_indices.csv (chỉ cần khi ĐO tiếng kênh mẫu).")
    sd = torch.load(MO_HINH / "Cnn14_DecisionLevelMax_mAP=0.385.pth", map_location="cpu", weights_only=False)["model"]
    thieu, du = m.load_state_dict(sd, strict=False)
    assert not [k for k in thieu if "num_batches" not in k], thieu
    return m.eval().to(device), device


def nhan():
    with open(MO_HINH / "class_labels_indices.csv", encoding="utf-8") as f:
        return [r["display_name"] for r in csv.DictReader(f)]


@torch.no_grad()
def goi_ten(m, device, y, khoi_s=60):
    """y mono 32 kHz → (N, 527) mỗi 10 ms."""
    out = []
    L = khoi_s * SR
    for i in range(0, len(y), L):
        seg = y[i:i + L]
        n = int(round(len(seg) / SR * 100))
        if len(seg) < SR:
            seg = np.pad(seg, (0, SR - len(seg)))
        fw = m(torch.from_numpy(seg.astype(np.float32))[None].to(device))[0].cpu().numpy()
        out.append(fw[:n])
    return np.concatenate(out)
