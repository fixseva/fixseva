import { prisma } from "@/lib/prisma";
import { CMSBlock } from "./client";

export default async function AdminCMSPage() {
  const content = await prisma.siteContent.findMany();
  const contentMap = content.reduce((acc, curr) => ({ ...acc, [curr.key]: curr.value }), {} as Record<string, string>);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Content Management System</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <CMSBlock 
          title="Homepage Hero Title"
          description="Update the main hero text visible on the customer portal landing page."
          iconName="LayoutTemplate"
          colorClass="bg-primary/10 text-primary"
          dataKey="hero_title"
          defaultValue={contentMap["hero_title"]}
        />
        <CMSBlock 
          title="Homepage Hero Subtitle"
          description="Update the small grey text underneath the hero title."
          iconName="LayoutTemplate"
          colorClass="bg-primary/10 text-primary"
          dataKey="hero_subtitle"
          defaultValue={contentMap["hero_subtitle"]}
        />

        <CMSBlock 
          title="Promotional Banner Image URL"
          description="Provide a direct URL to a banner image to display on the top of the app."
          iconName="ImageIcon"
          colorClass="bg-green-100 text-green-600"
          dataKey="promo_banner"
          defaultValue={contentMap["promo_banner"]}
        />

        <CMSBlock 
          title="Platform UPI ID"
          description="Technicians will display this UPI ID formatted as a QR Code to customers to collect payments natively."
          iconName="MessageSquare" // Hacky quick icon mapping since we just used 3
          colorClass="bg-red-100 text-red-600"
          dataKey="upi_id"
          defaultValue={contentMap["upi_id"] || "8227834030@ybl"}
        />
      </div>
    </div>
  );
}
