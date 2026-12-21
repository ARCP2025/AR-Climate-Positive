// Where enquiries go. Set at build time:
//   PUBLIC_HOST=allinkl  -> own PHP handler /kontakt.php on the ALL-INKL webspace
//   (anything else)      -> Netlify Forms (form "kontakt")
// The Netlify build (netlify.toml) and the ALL-INKL build (GitHub workflow)
// can therefore run from the same main branch at the same time.
export const formBackend: "php" | "netlify" =
  import.meta.env.PUBLIC_HOST === "allinkl" ? "php" : "netlify";

/** Attributes for the <form> element. */
export const formAttrs: Record<string, string> =
  formBackend === "php"
    ? { action: "/kontakt.php" }
    : { name: "kontakt", action: "/", "data-netlify": "true", "netlify-honeypot": "botcheck" };

/** Sends the form; resolves true on success. */
export async function sendForm(form: HTMLFormElement): Promise<boolean> {
  const data = new FormData(form);
  if (formBackend === "php") {
    const response = await fetch("/kontakt.php", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data,
    });
    const result = await response.json();
    return Boolean(result.success);
  }
  const response = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(data as any).toString(),
  });
  return response.ok;
}
