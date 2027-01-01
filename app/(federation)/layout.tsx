import RoleWorkspaceLayout from "@/components/layout/RoleWorkspaceLayout";

type FederationLayoutProps = {
  children: React.ReactNode;
};

export default function FederationLayout({
  children,
}: FederationLayoutProps) {
  return (
    <RoleWorkspaceLayout
      role="Federation Administration"
      initials="FA"
      navigation={[
        { label: "Federation overview", href: "/federation" },
        { label: "Athletes", href: "/athletes" },
        { label: "Licences", href: "/licences" },
        { label: "Transfers", href: "/transfers" },
      ]}
    >
      {children}
    </RoleWorkspaceLayout>
  );
}
