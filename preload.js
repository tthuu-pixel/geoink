// Cầu nối an toàn giữa giao diện và tiến trình chính
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('mayTinh', {
  luu: (noiDung, ten, hoiLai) => ipcRenderer.invoke('luu', { noiDung, ten, hoiLai }),
  mo: () => ipcRenderer.invoke('mo'),
  moPdf: () => ipcRenderer.invoke('mo-pdf'),
  xuatAnh: (duLieu, ten) => ipcRenderer.invoke('xuat-anh', { duLieu, ten }),
  moLink: (url) => ipcRenderer.invoke('mo-link', url),
  giaLap: (yc) => ipcRenderer.invoke('gia-lap', yc),
  tikzAnh: (yc) => ipcRenderer.invoke('tikz-anh', yc),
  toanManHinh: () => ipcRenderer.invoke('toan-man-hinh'),
  khoaApp: (bat) => ipcRenderer.invoke('khoa-app', !!bat),
  khiManHinh: (f) => ipcRenderer.on('trang-thai-man-hinh', (e, tt) => f(tt)),
  khiChanDong: (f) => ipcRenderer.on('khoa-chan-dong', () => f()),
  phienBan: () => ipcRenderer.invoke('phien-ban'),
  tepKhoiDong: () => ipcRenderer.invoke('tep-khoi-dong'),
  khiMoTep: (f) => ipcRenderer.on('mo-tep', (e, d) => f(d)),
  khiHoiDong: (f) => ipcRenderer.on('hoi-dong', () => f()),
  dongThat: () => ipcRenderer.send('dong-that'),
  anCuaSo: () => ipcRenderer.send('an-cua-so'),
  chepAnh: (duLieu) => ipcRenderer.invoke('chep-anh', duLieu),
  docClipboard: () => ipcRenderer.invoke('doc-clipboard'),
  // thư viện sổ trên máy
  thuVien: (hd, duong, noiDung) => ipcRenderer.invoke('thu-vien', { hd, duong, noiDung }),
  // đồng bộ thư viện qua Google Drive
  ggDangNhap: () => ipcRenderer.invoke('gg-dang-nhap'),
  ggTrangThai: () => ipcRenderer.invoke('gg-trang-thai'),
  ggDangXuat: () => ipcRenderer.invoke('gg-dang-xuat'),
  ggGoi: (yc) => ipcRenderer.invoke('gg-goi', yc),
  // AI: khoá API (cất mã hoá trong tiến trình chính) và gọi nhà cung cấp
  aiKhoa: (hd, ncc, khoa) => ipcRenderer.invoke('ai-khoa', { hd, ncc, khoa }),
  aiGoi: (yc) => ipcRenderer.invoke('ai-goi', yc),
  quyTacLatex: () => ipcRenderer.invoke('quy-tac-latex'),
  luuChu: (noiDung, ten, loai) => ipcRenderer.invoke('luu-chu', { noiDung, ten, loai }),
  khoHinh: (hd, tep, du) => ipcRenderer.invoke('kho-hinh', { hd, tep, du }),
  // tài khoản GeoLab
  taiKhoan: (hd, duLieu) => ipcRenderer.invoke('tai-khoan', { hd, duLieu }),
  // tự cập nhật
  khiCapNhat: (f) => ipcRenderer.on('cap-nhat', (e, d) => f(d)),
  kiemTraCapNhat: () => ipcRenderer.invoke('cap-nhat-kiem-tra'),
  taiCapNhat: () => ipcRenderer.invoke('cap-nhat-tai'),
  caiCapNhat: () => ipcRenderer.send('cap-nhat-cai'),
});
