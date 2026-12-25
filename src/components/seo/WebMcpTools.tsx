"use client";

import { useEffect } from "react";
import { CONTACT_INFO, SITE_NAME, SITE_URL } from "@/lib/seo";

interface WebMcpToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, unknown>;
    required?: string[];
  };
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool?: (tool: WebMcpToolDefinition) => void;
  };
}

export function WebMcpTools() {
  useEffect(() => {
    const nav = navigator as NavigatorWithModelContext;
    const registerTool = nav.modelContext?.registerTool;
    if (typeof registerTool !== "function") {
      return;
    }

    const tools: WebMcpToolDefinition[] = [
      {
        name: "get_company_info",
        description:
          "Get Global Advertising contact details, Mumbai studio address, and core capabilities.",
        inputSchema: {
          type: "object",
          properties: {},
        },
        execute: () => ({
          name: SITE_NAME,
          url: SITE_URL,
          phone: CONTACT_INFO.phone,
          email: CONTACT_INFO.email,
          address: `${CONTACT_INFO.streetAddress}, ${CONTACT_INFO.city} - ${CONTACT_INFO.postalCode}, ${CONTACT_INFO.country}`,
        }),
      },
      {
        name: "list_services",
        description:
          "List digital printing, signage, and physical branding services offered by Global Advertising.",
        inputSchema: {
          type: "object",
          properties: {
            category: {
              type: "string",
              description: "Optional filter: 'digital' or 'display'",
            },
          },
        },
        execute: ({ category }) => {
          const digital = [
            "Flex Printing",
            "Star Flex Printing",
            "Vinyl Printing",
            "Eco-Solvent Printing",
            "UV Eco Printing",
            "High-Resolution Digital Printing",
          ];
          const display = [
            "Standee Printing",
            "Roll-Up Standees",
            "Outdoor Branding",
            "Shop Branding",
            "Event Branding",
            "Hoarding & Banner Printing",
          ];
          if (category === "digital") return { services: digital, url: `${SITE_URL}/services` };
          if (category === "display") return { services: display, url: `${SITE_URL}/services` };
          return { digital, display, url: `${SITE_URL}/services` };
        },
      },
      {
        name: "open_quote_page",
        description: "Get the quote request URL or navigate to the Get a Quote form.",
        inputSchema: {
          type: "object",
          properties: {
            navigate: {
              type: "boolean",
              description: "If true, navigates the browser to /get-a-quote",
            },
          },
        },
        execute: ({ navigate }) => {
          if (navigate === true && typeof window !== "undefined") {
            window.location.assign("/get-a-quote");
          }
          return { quoteUrl: `${SITE_URL}/get-a-quote` };
        },
      },
    ];

    for (const tool of tools) {
      try {
        registerTool.call(nav.modelContext, tool);
      } catch {
        // Ignore duplicate registration across client navigations
      }
    }
  }, []);

  return null;
}
