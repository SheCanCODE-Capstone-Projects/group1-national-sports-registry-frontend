import MinistryLayout from "@/components/layout/MinistryLayout";

type MinistryRouteLayoutProps = {
  children: React.ReactNode;
};

export default function MinistryRouteLayout({
  children,
}: MinistryRouteLayoutProps) {
  return <MinistryLayout>{children}</MinistryLayout>;
}
