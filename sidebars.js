/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    "introduction",
    "faq",
    {
      type: "category",
      label: "🚚 Migration",
      items: ["migration/nexo"],
    },
    {
      type: "category",
      label: "🛠️ Tools",
      link: { type: "doc", id: "tools/index" },
      items: [
        "tools/guis",
        "tools/ranks",
      ],
    },
    {
      type: "category",
      label: "⚙️ Configuration",
      className: "sidebar-configuration",
      link: { type: "doc", id: "configuration/index" },
      items: [
        {
          type: "category",
          label: "🗡️ Items",
          link: { type: "doc", id: "configuration/items/index" },
          items: [
            {
              type: "category",
              label: "🔢 Data",
              items: [
                "configuration/items/data/components",
                "configuration/items/data/properties",
              ],
            },
            "configuration/items/appearance",
            {
              type: "category",
              label: "🔧 Behavior",
              link: { type: "doc", id: "configuration/items/behavior/index" },
              items: [
                "configuration/items/behavior/tridents",
                "configuration/items/behavior/furniture",
                "configuration/items/behavior/blocks",
                "configuration/items/behavior/paintings",
              ],
            },
          ],
        },
        {
          type: "category",
          label: "🖼️ Glyphs",
          link: { type: "doc", id: "configuration/glyphs/index" },
          items: [
            "configuration/glyphs/huds",
          ],
        },
        {
          type: "category",
          label: "🔊 Sounds",
          link: { type: "doc", id: "configuration/sounds/index" },
          items: [],
        },
        {
          type: "category",
          label: "🏳️ Languages",
          link: { type: "doc", id: "configuration/languages/index" },
          items: [],
        },
        {
          type: "category",
          label: "📖 Recipes",
          link: { type: "doc", id: "configuration/recipes/index" },
          items: [],
        },
      ],
    },
    {
      type: "category",
      label: "🕹️ Usage",
      link: { type: "doc", id: "usage/index" },
      items: [
        {
          type: "category",
          label: "📖 Tutorials",
          link: { type: "doc", id: "usage/tutorials/index" },
          items: [
            "usage/tutorials/13lfg3",
            "usage/tutorials/23ho7",
            "usage/tutorials/39d3x",
            "usage/tutorials/491d3",
            "usage/tutorials/9d13l",
            "usage/tutorials/a7k2m",
            "usage/tutorials/c82mx",
            "usage/tutorials/d017g",
            "usage/tutorials/d31l5f",
            "usage/tutorials/f3g7k",
            "usage/tutorials/f4q9x",
            "usage/tutorials/g7p4t",
            "usage/tutorials/h2k8m",
            "usage/tutorials/v6n8r",
          ],
        },
        "usage/commands",
        "usage/merging",
        "usage/hosting",
        {
          type: "category",
          label: "⚙️ Settings",
          link: { type: "doc", id: "usage/settings/index" },
          items: [
            "usage/settings/protection",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "🤝 Compatibility",
      link: { type: "doc", id: "compatibility/index" },
      items: [
        "compatibility/placeholderapi",
        "compatibility/deluxemenus",
        "compatibility/skript",
        "compatibility/viaversion",
        "compatibility/packlayer",
        "compatibility/modelengine",
        "compatibility/mythichud",
        "compatibility/mythiccrucible",
        "compatibility/mythicmobs",
        "compatibility/mmoitems",
        "compatibility/betterhud",
        "compatibility/blocklocker",
        "compatibility/ecoitems",
        "compatibility/executableitems",
        "compatibility/worldedit",
        "compatibility/mineresetlite",
        "compatibility/texteffects",
        {
          type: "category",
          label: "🧱 Bedrock",
          link: { type: "doc", id: "compatibility/bedrock/index" },
          items: [
            {
              type: "category",
              label: "🪶 BedrockGen",
              link: {
                type: "doc",
                id: "compatibility/bedrock/bedrockgen/index",
              },
              items: ["compatibility/bedrock/bedrockgen/usage"],
            },
          ],
        },
        {
          type: "category",
          label: "🌍 World Generators",
          link: { type: "doc", id: "compatibility/generators/index" },
          items: [
            "compatibility/generators/iris",
            "compatibility/generators/terralith",
            "compatibility/generators/customoregen",
          ],
        },
        {
          type: "category",
          label: "📂 Archives",
          link: { type: "doc", id: "compatibility/archives/index" },
          items: [
            "compatibility/archives/bossshoppro",
            "compatibility/archives/cratereloaded",
            "compatibility/archives/trmenu",
            "compatibility/archives/epicworldgenerator",
            "compatibility/archives/realisticworldgenerator",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "🔧 Developers",
      link: { type: "doc", id: "developers/index" },
      items: [
        "developers/compiling",
        "developers/addmechanic",
        "developers/addcompatibility",
        "developers/addpackhosting",
        "developers/contributing",
        "developers/api",
      ],
    },
  ],
};

export default sidebars;
