import { company } from "@/data/company";

export default function WhatsAppButton() {
  return (
    <a
      href={company.whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Super Foods on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition hover:scale-105 md:bottom-8 md:right-8"
    >
      <svg viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor" aria-hidden>
        <path d="M16.04 3C9.39 3 4 8.38 4 15.02c0 2.12.56 4.2 1.62 6.03L4 29l8.16-1.58a12.04 12.04 0 0 0 3.88.64h.01C22.68 28.06 28 22.68 28 16.04 28 9.4 22.68 3 16.04 3Zm0 22.9c-1.24 0-2.46-.22-3.6-.65l-.26-.1-4.84.94.97-4.7-.17-.28a9.9 9.9 0 0 1-1.5-5.1c0-5.47 4.45-9.92 9.41-9.92 5.47 0 9.75 4.45 9.75 9.92 0 5.47-4.28 9.9-9.76 9.9Zm5.44-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
    </a>
  );
}
