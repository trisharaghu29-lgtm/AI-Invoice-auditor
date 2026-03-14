const BASE_URL = "http://127.0.0.1:8000";

export async function uploadInvoice(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${BASE_URL}/extract-invoice`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}

export async function validateInvoice(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetch(`${BASE_URL}/validate-invoice`, {
    method: "POST",
    body: formData,
  });
  return res.json();
}