import { useEffect, useState, type FormEvent } from 'react';
import { Bell, Globe, KeyRound, LogOut, Moon, Palette, Shield, User } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';

function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      role="switch"
      aria-checked={on}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${
        on ? 'bg-accent' : 'bg-white/[0.12]'
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-300 ${
          on ? 'left-[22px]' : 'left-0.5'
        }`}
      />
    </button>
  );
}

function SettingRow({
  icon: Icon,
  title,
  description,
  control,
}: {
  icon: typeof Bell;
  title: string;
  description: string;
  control: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 px-5 py-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/12 text-accent">
        <Icon size={17} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-ink">{title}</p>
        <p className="mt-0.5 text-xs text-ink-faint">{description}</p>
      </div>
      {control}
    </div>
  );
}

interface ProfileRow {
  display_name: string | null;
  timezone: string;
  created_at: string;
}

export function SettingsPage() {
  const { user, signOut, updatePassword } = useAuth();

  const [profile, setProfile] = useState<ProfileRow | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [profileBusy, setProfileBusy] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);

  const [passwordOpen, setPasswordOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [passwordBusy, setPasswordBusy] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);

  const [notifications, setNotifications] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [aiMemory, setAiMemory] = useState(true);

  useEffect(() => {
    if (!user) return;
    supabase
      .from('profiles')
      .select('display_name, timezone, created_at')
      .eq('id', user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setProfile(data);
          setDisplayName(data.display_name ?? '');
        }
      });
  }, [user]);

  const saveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setProfileBusy(true);
    setProfileSaved(false);
    const { error } = await supabase
      .from('profiles')
      .update({ display_name: displayName.trim() || null })
      .eq('id', user.id);
    setProfileBusy(false);
    if (!error) setProfileSaved(true);
  };

  const changePassword = async (e: FormEvent) => {
    e.preventDefault();
    setPasswordBusy(true);
    setPasswordMessage(null);
    const message = await updatePassword(newPassword);
    setPasswordBusy(false);
    if (message) {
      setPasswordMessage(message);
    } else {
      setPasswordMessage('Password updated.');
      setNewPassword('');
      setPasswordOpen(false);
    }
  };

  const initials = (profile?.display_name || user?.email || '?')
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  const memberSince = profile
    ? new Date(profile.created_at).toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      })
    : '—';

  const inputClass =
    'rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:border-accent/40 focus:outline-none';

  return (
    <div className="animate-fade-up">
      <PageHeader title="Settings" subtitle="Your profile, appearance and privacy." />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-1">
          <div className="flex flex-col items-center text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/15 font-display text-2xl font-semibold text-accent shadow-glow">
              {initials || '?'}
            </span>
            <h2 className="mt-4 font-display text-lg font-semibold text-ink">
              {profile?.display_name || 'Your profile'}
            </h2>
            <p className="text-sm text-ink-muted">{user?.email}</p>
            <Badge tone="accent" className="mt-3">
              Personal workspace
            </Badge>
          </div>
          <div className="mt-6 space-y-2 border-t border-white/[0.06] pt-5 text-sm">
            <div className="flex justify-between">
              <span className="text-ink-faint">Member since</span>
              <span className="text-ink-muted">{memberSince}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-ink-faint">Time zone</span>
              <span className="text-ink-muted">{profile?.timezone ?? 'UTC'}</span>
            </div>
          </div>
          <button
            onClick={() => signOut()}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-red-400/30 bg-red-400/10 px-4 py-2.5 text-sm font-medium text-red-300 transition-colors duration-200 hover:bg-red-400/20"
          >
            <LogOut size={15} />
            Sign out
          </button>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card className="overflow-hidden">
            <div className="px-5 pt-5 pb-1">
              <h2 className="font-display font-semibold text-ink">Profile details</h2>
            </div>
            <form onSubmit={saveProfile} className="space-y-4 px-5 pb-5 pt-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-faint">
                  Display name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="How should we call you?"
                  className={`${inputClass} w-full`}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-ink-faint">Email</label>
                <input
                  type="email"
                  value={user?.email ?? ''}
                  disabled
                  className={`${inputClass} w-full opacity-50`}
                />
              </div>
              {profileSaved && <p className="text-xs text-accent">Profile saved.</p>}
              <button
                type="submit"
                disabled={profileBusy}
                className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-navy-deep transition-all duration-200 hover:brightness-110 active:scale-[0.98] disabled:opacity-60"
              >
                {profileBusy ? 'Saving…' : 'Save profile'}
              </button>
            </form>
          </Card>

          <Card className="overflow-hidden">
            <div className="px-5 pt-5 pb-1">
              <h2 className="font-display font-semibold text-ink">Security</h2>
            </div>
            {!passwordOpen ? (
              <SettingRow
                icon={KeyRound}
                title="Password"
                description="Change the password you sign in with."
                control={
                  <button
                    onClick={() => {
                      setPasswordOpen(true);
                      setPasswordMessage(null);
                    }}
                    className="rounded-lg border border-white/[0.1] px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:border-accent/30 hover:text-accent"
                  >
                    Change
                  </button>
                }
              />
            ) : (
              <form onSubmit={changePassword} className="space-y-4 px-5 pb-5 pt-3">
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="New password"
                  autoComplete="new-password"
                  className={`${inputClass} w-full`}
                />
                {passwordMessage && <p className="text-xs text-accent">{passwordMessage}</p>}
                <div className="flex gap-2">
                  <button
                    type="submit"
                    disabled={passwordBusy}
                    className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-navy-deep transition-all duration-200 hover:brightness-110 disabled:opacity-60"
                  >
                    {passwordBusy ? 'Saving…' : 'Save password'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPasswordOpen(false)}
                    className="rounded-xl border border-white/[0.1] px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </Card>

          <Card className="divide-y divide-white/[0.05] overflow-hidden">
            <div className="px-5 pt-5 pb-1">
              <h2 className="font-display font-semibold text-ink">Appearance & notifications</h2>
            </div>
            <SettingRow
              icon={Moon}
              title="Dark theme"
              description="Midnight navy is the default theme."
              control={<Badge tone="accent">Always on</Badge>}
            />
            <SettingRow
              icon={Bell}
              title="Daily reminders"
              description="A nudge each morning with today's tasks."
              control={<Toggle on={notifications} onToggle={() => setNotifications((v) => !v)} />}
            />
            <SettingRow
              icon={Globe}
              title="Weekly digest email"
              description="A Sunday summary of your week."
              control={<Toggle on={weeklyDigest} onToggle={() => setWeeklyDigest((v) => !v)} />}
            />
          </Card>

          <Card className="divide-y divide-white/[0.05] overflow-hidden">
            <div className="px-5 pt-5 pb-1">
              <h2 className="flex items-center gap-2 font-display font-semibold text-ink">
                <Shield size={16} className="text-accent" />
                Privacy & AI
              </h2>
            </div>
            <SettingRow
              icon={Palette}
              title="Assistant memory"
              description="Let the AI remember preferences across chats. Your data is never shared with anyone else."
              control={<Toggle on={aiMemory} onToggle={() => setAiMemory((v) => !v)} />}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}
