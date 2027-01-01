import RoleWorkspaceLayout from "@/components/layout/RoleWorkspaceLayout";

type ClubLayoutProps = {
  children: React.ReactNode;
};

export default function ClubLayout({ children }: ClubLayoutProps) {
  return (
    <RoleWorkspaceLayout
      role="Club Administration"
      initials="CA"
      navigation={[
        { label: "Club overview", href: "/club" },
        { label: "Athletes", href: "/club/athletes" },
        { label: "Licences", href: "/club/licences" },
        { label: "Transfers", href: "/club/transfers" },
      ]}
    >
      {children}
    </RoleWorkspaceLayout>
  );
}
