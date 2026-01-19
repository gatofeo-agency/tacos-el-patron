export async function onRequest(context) {
  // Solo permitir POST
  if (context.request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  try {
    const formData = await context.request.formData();
    const body = Object.fromEntries(formData);
    
    // Validación básica
    if (!body.email || !body.message) {
      return new Response("Email y mensaje son requeridos", { status: 400 });
    }
    
    // Enviar email via Resend
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${context.env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: context.env.FROM_EMAIL || "Formulario Web <onboarding@resend.dev>",
        to: context.env.CLIENT_EMAIL,
        subject: `Nuevo contacto: ${body.name || "Sin nombre"}`,
        html: `
          <h2>Nuevo mensaje desde tu sitio web</h2>
          <p><strong>Nombre:</strong> ${body.name || "No proporcionado"}</p>
          <p><strong>Email:</strong> ${body.email}</p>
          <p><strong>Teléfono:</strong> ${body.phone || "No proporcionado"}</p>
          <p><strong>Mensaje:</strong></p>
          <p>${body.message}</p>
        `
      })
    });
    
    if (!res.ok) {
      const error = await res.text();
      console.error("Resend error:", error);
      return new Response("Error enviando email", { status: 500 });
    }
    
    // Redirect a página de éxito
    const url = new URL(context.request.url);
    return Response.redirect(`${url.origin}/success`, 303);
    
  } catch (error) {
    console.error("Contact form error:", error);
    return new Response("Error procesando el formulario", { status: 500 });
  }
}