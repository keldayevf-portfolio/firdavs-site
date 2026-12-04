import { getDictionary } from "@/lib/i18n";
import { listMessages } from "@/lib/data";
import { deleteMessage } from "../../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

export default async function AdminMessagesPage() {
  const { t } = await getDictionary();
  const messages = listMessages();

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl font-semibold">{t.admin.messages}</h1>
        <p className="mt-1 font-mono text-[11px] text-muted-2">{messages.length} items</p>
      </div>

      {messages.length === 0 ? (
        <div className="surface px-6 py-14 text-center text-[13px] text-muted">{t.admin.noMessages}</div>
      ) : (
        <ul className="space-y-3">
          {messages.map((message) => (
            <li key={message.id} className="surface p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-[13.5px] font-medium text-white">{message.name}</p>
                  <a
                    href={`mailto:${message.email}`}
                    className="font-mono text-[11px] text-accent hover:underline"
                  >
                    {message.email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] text-muted-2">{message.created_at.slice(0, 16)}</span>
                  <form action={deleteMessage}>
                    <input type="hidden" name="id" value={message.id} />
                    <ConfirmButton label={t.admin.delete} message={t.admin.confirmDelete} />
                  </form>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-[13px] leading-relaxed text-muted">
                {message.message}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
