import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone, MessageCircle } from "lucide-react";

interface ContactEditorProps {
  whatsapp: string;
  onChange: (whatsapp: string) => void;
}

const ContactEditor = ({ whatsapp, onChange }: ContactEditorProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-display font-semibold mb-1">Contact</h2>
        <p className="text-sm text-muted-foreground">
          Add your WhatsApp number for direct contact.
        </p>
      </div>

      <div className="p-4 rounded-xl border border-border bg-card/50 space-y-4">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-500/5 flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-green-500" />
          </div>
          <div>
            <h3 className="font-semibold">WhatsApp Contact</h3>
            <p className="text-sm text-muted-foreground">Visitors can message you directly</p>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="whatsapp">WhatsApp Number</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="whatsapp"
              value={whatsapp}
              onChange={(e) => onChange(e.target.value)}
              placeholder="+1 234 567 8900"
              className="pl-10"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Include country code (e.g., +1 for US, +91 for India)
          </p>
        </div>
      </div>

      <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
        <div className="flex items-start gap-3">
          <MessageCircle className="w-5 h-5 text-green-500 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-green-400">Direct WhatsApp Link</p>
            <p className="text-xs text-muted-foreground mt-1">
              {whatsapp ? (
                <span>wa.me/{whatsapp.replace(/[^0-9]/g, '')}</span>
              ) : (
                <span>Enter your number to generate link</span>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactEditor;
