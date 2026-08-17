import { BarChart3, Home, Upload, User } from "lucide-react";

const navigation = [
  { id: "home", label: "Home", icon: Home },
  { id: "upload", label: "Upload", icon: Upload },
  { id: "insights", label: "Insights", icon: BarChart3 },
  { id: "profile", label: "Profile", icon: User },
];

function PatientShell({ activeView, onNavigate, bottomNav = true, children }) {
  return (
    <main className="min-h-screen bg-muted/60 py-0 sm:py-10">
      <div className="mx-auto w-full max-w-[420px] sm:max-w-[400px]">
        <div className="phone-shell relative overflow-hidden bg-background sm:rounded-[2.5rem] sm:border-[10px] sm:border-foreground/90 sm:shadow-float">
          <div className={`min-h-screen sm:min-h-[812px] ${bottomNav ? "pb-24" : ""}`}>{children}</div>
          {bottomNav && (
            <nav className="absolute inset-x-0 bottom-0 border-t border-border bg-card/95 px-2 pb-3 pt-2 backdrop-blur">
              <ul className="grid grid-cols-4">
                {navigation.map(({ id, label, icon: Icon }) => {
                  const active = activeView === id;
                  return (
                    <li key={id}>
                      <button className={`tap flex w-full flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-semibold ${active ? "text-primary" : "text-muted-foreground"}`} onClick={() => onNavigate(id)} type="button">
                        <span className={`grid h-8 w-8 place-items-center rounded-full ${active ? "bg-primary-soft" : ""}`}><Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.4 : 1.9} /></span>
                        {label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </main>
  );
}

export { PatientShell };
