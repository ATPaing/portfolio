const CV_FILE_URL = '/Aung%20Thet%20Paing_CV.pdf';
const CV_DOWNLOAD_NAME = 'cv.pdf';

export async function downloadCv() {
  const response = await fetch(CV_FILE_URL);
  if (!response.ok) return;
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = CV_DOWNLOAD_NAME;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
