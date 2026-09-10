import type { Appearance } from "@clerk/types";

/**
 * Daylight Studio — single source of truth for every Clerk surface.
 * Keeps SignIn, SignUp, OrganizationSwitcher, UserButton,
 * CreateOrganization and OrganizationProfile inside the app's
 * restrained light-professional system, and hides the
 * "Development mode" badge everywhere (with CSS + JS backup).
 */
export const clerkAppearance = {
  variables: {
    colorPrimary: "#4F46E5",
    colorBackground: "#ffffff",
    colorInputBackground: "#ffffff",
    colorText: "#18181b",
    colorTextSecondary: "#71717a",
    colorInputText: "#18181b",
    colorDanger: "#dc2626",
    colorSuccess: "#059669",
    colorWarning: "#d97706",
    borderRadius: "12px",
    fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif",
  },
  layout: {
    logoImageUrl: "/logo.svg",
    logoPlacement: "inside",
    showOptionalFields: false,
    // Official switch: disables the "Development mode" striped banner + label
    // inside every Clerk component (they render null instead).
    unsafe_disableDevelopmentModeWarnings: true,
  },
  elements: {
    rootBox: "font-sans",
    cardBox: "shadow-[0_1px_2px_rgb(24_24_27/0.06),0_8px_24px_-8px_rgb(24_24_27/0.18)] border border-zinc-200 rounded-2xl",
    card: "rounded-2xl border-zinc-200 shadow-none bg-white",
    modalContent: "rounded-2xl",
    headerTitle: "tracking-tight font-semibold text-zinc-900 text-xl",
    headerSubtitle: "text-zinc-500 text-sm",
    formButtonPrimary:
      "bg-indigo-600 hover:bg-indigo-700 text-white rounded-[10px] font-semibold normal-case tracking-tight shadow-none transition-colors",
    buttonPrimary:
      "bg-indigo-600 hover:bg-indigo-700 text-white rounded-[10px] font-semibold shadow-none",
    socialButtonsBlockButton:
      "rounded-[10px] border-zinc-200 hover:bg-zinc-50 text-zinc-700 font-medium transition-colors",
    dividerLine: "bg-zinc-200",
    dividerText: "text-zinc-400 text-xs",
    formFieldLabel: "text-zinc-700 text-[13px] font-medium",
    formFieldInput:
      "rounded-[10px] border-zinc-200 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 text-zinc-900 placeholder:text-zinc-400",
    formFieldInputShowPasswordButton: "text-zinc-400 hover:text-zinc-600",
    footer: "rounded-b-2xl",
    footerActionText: "text-zinc-500 text-xs",
    footerActionLink: "text-indigo-600 hover:text-indigo-700 font-medium",
    identityPreview: "rounded-[10px] border-zinc-200",
    avatarBox: "rounded-full",
    userButtonPopoverCard:
      "rounded-2xl border border-zinc-200 shadow-[0_1px_2px_rgb(24_24_27/0.06),0_8px_24px_-8px_rgb(24_24_27/0.18)]",
    userButtonPopoverActionButton: "hover:bg-zinc-50 rounded-lg text-zinc-700",
    organizationSwitcherTrigger:
      "rounded-[10px] border border-zinc-200 bg-white hover:bg-zinc-50 px-2.5 py-1.5 w-full justify-between gap-2 shadow-none transition-colors",
    organizationSwitcherTriggerIcon: "text-zinc-400",
    organizationPreviewTextContainer: "gap-0",
    organizationPreviewMainIdentifier: "text-[13px] font-semibold text-zinc-900 truncate",
    organizationPreviewSecondaryIdentifier: "text-xs text-zinc-500 truncate",
    organizationSwitcherPopoverCard:
      "rounded-2xl border border-zinc-200 shadow-[0_1px_2px_rgb(24_24_27/0.06),0_8px_24px_-8px_rgb(24_24_27/0.18)]",
    organizationSwitcherPopoverActionButton: "hover:bg-zinc-50 rounded-lg",
    createOrganizationInput: "rounded-[10px]",
    navbar: "rounded-l-2xl",
    navbarButton: "rounded-lg data-[active]:bg-indigo-50 data-[active]:text-indigo-700",
    profileSectionPrimaryButton: "text-indigo-600 hover:text-indigo-700",
    badge: "rounded-full",
    // Development-mode badge: never render it, on any component.
    developmentModeBadge: "hidden",
  },
} satisfies Appearance;
