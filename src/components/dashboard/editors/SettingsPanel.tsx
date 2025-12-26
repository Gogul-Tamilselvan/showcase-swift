import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Globe, Lock, Trash2 } from "lucide-react";

interface SettingsPanelProps {
  subdomain: string;
  onChange: (subdomain: string) => void;
}

const SettingsPanel = ({ subdomain, onChange }: SettingsPanelProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold mb-1">Settings</h2>
        <p className="text-sm text-muted-foreground">
          Configure your portfolio settings.
        </p>
      </div>

      {/* Subdomain */}
      <div className="space-y-4 p-4 rounded-lg border border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Globe className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-medium">Portfolio URL</h3>
            <p className="text-sm text-muted-foreground">
              Your portfolio's web address
            </p>
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="subdomain">Subdomain</Label>
          <div className="flex">
            <Input
              id="subdomain"
              value={subdomain}
              onChange={(e) => onChange(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
              className="rounded-r-none"
            />
            <span className="px-3 flex items-center bg-muted border border-l-0 border-input rounded-r-lg text-sm text-muted-foreground">
              .foliofy.io
            </span>
          </div>
        </div>
      </div>

      {/* Custom Domain (Pro) */}
      <div className="space-y-4 p-4 rounded-lg border border-border bg-muted/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
            <Lock className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="flex-1">
            <h3 className="font-medium">Custom Domain</h3>
            <p className="text-sm text-muted-foreground">
              Use your own domain name
            </p>
          </div>
          <span className="px-2 py-1 bg-accent/20 text-accent text-xs font-medium rounded">
            Pro
          </span>
        </div>
        <Button variant="secondary" className="w-full" disabled>
          Upgrade to Pro
        </Button>
      </div>

      {/* Privacy */}
      <div className="space-y-4 p-4 rounded-lg border border-border">
        <h3 className="font-medium">Privacy</h3>
        <div className="flex items-center justify-between">
          <div>
            <Label>Password Protection</Label>
            <p className="text-xs text-muted-foreground">
              Require a password to view
            </p>
          </div>
          <Switch disabled />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <Label>Hide from Search Engines</Label>
            <p className="text-xs text-muted-foreground">
              Prevent indexing by Google
            </p>
          </div>
          <Switch />
        </div>
      </div>

      {/* Danger Zone */}
      <div className="space-y-4 p-4 rounded-lg border border-destructive/30 bg-destructive/5">
        <h3 className="font-medium text-destructive">Danger Zone</h3>
        <Button variant="destructive" size="sm" className="w-full">
          <Trash2 className="w-4 h-4 mr-2" />
          Delete Portfolio
        </Button>
      </div>
    </div>
  );
};

export default SettingsPanel;
