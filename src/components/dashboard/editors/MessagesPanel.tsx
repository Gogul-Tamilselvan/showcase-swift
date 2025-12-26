import { Mail, Clock, Inbox } from "lucide-react";

const mockMessages = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    message: "Hi! I saw your portfolio and loved your work. Would you be interested in discussing a potential project?",
    date: "2 hours ago",
    read: false,
  },
  {
    id: "2",
    name: "Mike Chen",
    email: "mike@techcorp.com",
    message: "We're looking for a developer with your skillset. Please reach out when you have time.",
    date: "1 day ago",
    read: true,
  },
  {
    id: "3",
    name: "Emily Davis",
    email: "emily@startup.io",
    message: "Great portfolio! I'm impressed by your projects. Let's connect!",
    date: "3 days ago",
    read: true,
  },
];

const MessagesPanel = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-1">Messages</h2>
        <p className="text-sm text-muted-foreground">
          View messages from your contact form.
        </p>
      </div>

      <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
        <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
          <Inbox className="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <p className="font-medium">{mockMessages.length} messages</p>
          <p className="text-sm text-muted-foreground">
            {mockMessages.filter((m) => !m.read).length} unread
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {mockMessages.map((message) => (
          <div
            key={message.id}
            className={`p-4 rounded-lg border transition-colors cursor-pointer ${
              message.read
                ? "border-border bg-background hover:bg-muted/50"
                : "border-primary/30 bg-primary/5 hover:bg-primary/10"
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-sm font-medium">
                    {message.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-sm">{message.name}</p>
                  <p className="text-xs text-muted-foreground">{message.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {message.date}
              </div>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {message.message}
            </p>
            {!message.read && (
              <span className="inline-block mt-2 px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                New
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MessagesPanel;
