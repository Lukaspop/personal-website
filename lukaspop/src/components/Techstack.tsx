import React from "react";
import {
  Html5Original,
  Css3Original,
  SassOriginal,
  TailwindcssOriginal,
  NextjsOriginal,
  DotnetcoreOriginal,
  CsharpOriginal,
  NodejsOriginal,
  PostgresqlOriginal,
  MysqlOriginal,
  PrismaOriginal,
  GitOriginal,
  DockerOriginal,
  FigmaOriginal,
  ReactOriginal,
  JavascriptOriginal,
  PhpOriginal,
  WordpressOriginal,
  TypescriptOriginal,
  PythonOriginal,
  ThreejsOriginal,
  SymfonyOriginal,
  GraphqlPlain,
  DoctrineOriginal,
  RabbitmqOriginal,
  SwaggerOriginal,
  XmlOriginal,
  CapacitorOriginal,
  FirebaseOriginal,
  GitlabOriginal,
} from "devicons-react";
import { Braces, ChartColumn, Sparkles, Tag, TestTube } from "lucide-react";

type StackItem = {
  icon: React.ComponentType<{ size?: string | number }>;
  name: string;
  invert?: boolean;
};

type GroupKey = "frontend" | "backend" | "mobile" | "tools";

type StackGroup = {
  key: GroupKey;
  items: StackItem[];
};

// Lucide icons are used as a neutral fallback where devicons has no logo.
const groups: StackGroup[] = [
  {
    key: "frontend",
    items: [
      { icon: Html5Original, name: "HTML" },
      { icon: Css3Original, name: "CSS" },
      { icon: SassOriginal, name: "SCSS" },
      { icon: JavascriptOriginal, name: "JavaScript" },
      { icon: TypescriptOriginal, name: "TypeScript" },
      { icon: ReactOriginal, name: "React" },
      { icon: NextjsOriginal, name: "Next.js", invert: true },
      { icon: TailwindcssOriginal, name: "Tailwind" },
      { icon: ThreejsOriginal, name: "Three.js", invert: true },
    ],
  },
  {
    key: "backend",
    items: [
      { icon: NodejsOriginal, name: "Node.js" },
      { icon: DotnetcoreOriginal, name: ".NET" },
      { icon: CsharpOriginal, name: "C#" },
      { icon: PhpOriginal, name: "PHP" },
      { icon: PythonOriginal, name: "Python" },
      { icon: PostgresqlOriginal, name: "PostgreSQL" },
      { icon: MysqlOriginal, name: "SQL" },
      { icon: PrismaOriginal, name: "Prisma" },
      { icon: SymfonyOriginal, name: "Symfony", invert: true },
      { icon: GraphqlPlain, name: "GraphQL" },
      { icon: DoctrineOriginal, name: "Doctrine" },
      { icon: RabbitmqOriginal, name: "RabbitMQ" },
      { icon: Braces, name: "REST API" },
      { icon: SwaggerOriginal, name: "Swagger" },
      { icon: XmlOriginal, name: "XML" },
    ],
  },
  {
    key: "mobile",
    items: [
      { icon: CapacitorOriginal, name: "Capacitor" },
      { icon: FirebaseOriginal, name: "Firebase" },
    ],
  },
  {
    key: "tools",
    items: [
      { icon: GitOriginal, name: "Git" },
      { icon: WordpressOriginal, name: "Wordpress" },
      { icon: DockerOriginal, name: "Docker" },
      { icon: FigmaOriginal, name: "Figma" },
      { icon: GitlabOriginal, name: "GitLab CI/CD" },
      { icon: TestTube, name: "PHPUnit" },
      { icon: ChartColumn, name: "Google Analytics" },
      { icon: Tag, name: "Google Tag Manager" },
      { icon: Sparkles, name: "Claude Code" },
    ],
  },
];

function TechPill({ item }: { item: StackItem }) {
  const Icon = item.icon;

  return (
    <div className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 transition duration-300 hover:border-white/20 hover:bg-white/[0.05]">
      <div className={`flex h-10 w-10 items-center justify-center${item.invert ? " invert" : ""}`}>
        <Icon size="24" />
      </div>
      <span className="text-sm text-neutral-300 transition group-hover:text-white">
        {item.name}
      </span>
    </div>
  );
}

export default function TechStack({ titles }: { titles: Record<GroupKey, string> }) {
  return (
    <div className="mx-auto max-w-7xl space-y-10">
      {groups.map((group) => (
        <section key={group.key} className="space-y-4">
          <h3 className="text-sm font-medium tracking-[0.18em] text-neutral-500 uppercase">
            {titles[group.key]}
          </h3>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {group.items.map((item) => (
              <TechPill key={item.name} item={item} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
