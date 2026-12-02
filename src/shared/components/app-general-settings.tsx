import {
  SunIcon,
  MoonIcon,
  MonitorIcon,
  XIcon,
  Settings2Icon,
} from "lucide-react";
import { useParams } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
} from "@/shared/components/ui/dialog";
import { useTheme } from "@/shared/hooks/use-theme";
import { SidebarMenuButton } from "./ui/sidebar";
import { RadioGroup } from "@base-ui/react/radio-group";
import { RadioGroupItem } from "@/shared/components/ui/radio-group";
import { Button } from "@/shared/components/ui/button";
import { KBD } from "@/shared/components/kbd";
import { useRef } from "react";

const themes = [
  { label: "Light", value: "light", icon: <SunIcon /> },
  { label: "Dark", value: "dark", icon: <MoonIcon /> },
  { label: "System", value: "system", icon: <MonitorIcon /> },
];

export function AppGeneralSettings() {
  const [theme, setThemeAndStore] = useTheme();
  const dialogTriggerRef = useRef<HTMLButtonElement>(null);
  const { projectId } = useParams<{ projectId: string }>();

  return (
    <Dialog>
      <DialogTrigger
        ref={dialogTriggerRef}
        render={
          <SidebarMenuButton
            key="settings"
            tooltip="Settings"
            className="p-0 gap-0"
            isActive={false}
          >
            <div className="w-(--header-height) p-4">
              <Settings2Icon />
            </div>
            <span className="grow h-full flex items-center group-data-[collapsible=icon]:hidden">
              Settings
            </span>
            <KBD
              className="ml-auto mr-4 hidden md:flex group-data-[collapsible=icon]:hidden"
              action={() => dialogTriggerRef.current?.click()}
              enabled={!projectId}
            >
              Ctrl + Shift + ,
            </KBD>
          </SidebarMenuButton>
        }
      />
      <DialogContent className="min-w-[90dvw] min-h-[90dvh]">
        <DialogClose
          className="absolute right-0 h-10 aspect-square"
          render={
            <Button variant="ghost">
              <XIcon />
            </Button>
          }
        />
        <RadioGroup
          value={theme}
          onValueChange={setThemeAndStore}
          className="flex"
        >
          {themes.map((themeOption) => (
            <RadioGroupItem
              key={themeOption.value}
              value={themeOption.value}
              className="p-2"
            >
              {themeOption.icon}
            </RadioGroupItem>
          ))}
        </RadioGroup>
      </DialogContent>
    </Dialog>
  );
}
