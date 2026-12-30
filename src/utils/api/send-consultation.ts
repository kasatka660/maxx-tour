interface ConsultationData {
  name: string;
  phone: string;
  comment: string;
  website: string;
}

export const sendConsultation = async ({
  name,
  phone,
  comment,
  website,
}: ConsultationData) => {
  const response = await fetch("/api/consultation", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, phone, comment, website }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(
      body?.error ?? "Не удалось отправить заявку. Попробуйте ещё раз.",
    );
  }

  return response.json();
};
