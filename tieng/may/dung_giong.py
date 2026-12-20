# -*- coding: utf-8 -*-
"""Lớp đỡ nhỏ cho tieng_dong.py (bản chép Hộp): chỉ 2 hàm nó gọi. Kho kiểu không có máy giọng của Hộp."""
import os


def _con_song(pid):
    try:
        pid = int(pid)
    except (TypeError, ValueError):
        return False
    if os.name == 'nt':
        import ctypes
        h = ctypes.windll.kernel32.OpenProcess(0x1000, False, pid)
        if h:
            ctypes.windll.kernel32.CloseHandle(h); return True
        return False
    try:
        os.kill(pid, 0); return True
    except OSError:
        return False


def ke_hoach(kenh, video):
    raise SystemExit('kho kiểu: không có kế hoạch giọng của Hộp')
