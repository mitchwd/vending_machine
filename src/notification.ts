export function showNotification(message: string, success: boolean): void {
  let div = document.getElementById('message')!;
  div.textContent = message;
  div.style.display = 'block';
  div.className = success
    ? 'mt-4 p-3 rounded text-center font-semibold bg-green-100 text-green-800'
    : 'mt-4 p-3 rounded text-center font-semibold bg-red-100 text-red-800';

  setTimeout(() => {
    div.style.display = 'none';
  }, 3000);
}
