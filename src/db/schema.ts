import {
  pgTable,
  pgEnum,
  uuid,
  text,
  boolean,
  integer,
  timestamp,
  date,
  jsonb,
  primaryKey,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const roleFocusEnum = pgEnum("role_focus", ["fullstack", "ui", "both"]);
export const tagCategoryEnum = pgEnum("tag_category", ["role", "tech", "ui"]);
export const demoTypeEnum = pgEnum("demo_type", [
  "component",
  "shader",
  "sandbox",
]);
export const inquiryTypeEnum = pgEnum("inquiry_type", [
  "job",
  "freelance",
  "collab",
  "other",
]);
export const inquiryStatusEnum = pgEnum("inquiry_status", [
  "new",
  "replied",
  "spam",
  "archived",
]);

export interface ExperienceHighlights {
  designResponsibilities: string[];
  engineeringResponsibilities: string[];
  outcomes: string[];
  attribution: "solo" | "team" | "lead";
}

export const projects = pgTable(
  "projects",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    subtitle: text("subtitle").notNull(),
    roleFocus: roleFocusEnum("role_focus").notNull().default("both"),
    summary: text("summary").notNull(),
    challengeMd: text("challenge_md").notNull(),
    solutionMd: text("solution_md").notNull(),
    architectureMd: text("architecture_md").notNull(),
    coverImageUrl: text("cover_image_url").notNull(),
    liveUrl: text("live_url"),
    repoUrl: text("repo_url"),
    featured: boolean("featured").notNull().default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("projects_slug_uidx").on(table.slug),
    index("projects_featured_order_published_idx").on(
      table.featured,
      table.sortOrder,
      table.publishedAt
    ),
  ]
);

export const tags = pgTable(
  "tags",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    category: tagCategoryEnum("category").notNull(),
  },
  (table) => [uniqueIndex("tags_name_uidx").on(table.name)]
);

export const projectTags = pgTable(
  "project_tags",
  {
    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    tagId: uuid("tag_id")
      .notNull()
      .references(() => tags.id, { onDelete: "cascade" }),
  },
  (table) => [
    primaryKey({ columns: [table.projectId, table.tagId] }),
    index("project_tags_tag_id_idx").on(table.tagId),
  ]
);

export const projectMetrics = pgTable(
  "project_metrics",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    label: text("label").notNull(),
    value: text("value").notNull(),
  },
  (table) => [index("project_metrics_project_id_idx").on(table.projectId)]
);

export const experiences = pgTable(
  "experiences",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    companyName: text("company_name").notNull(),
    companyLogoUrl: text("company_logo_url"),
    roleTitle: text("role_title").notNull(),
    discipline: roleFocusEnum("discipline").notNull().default("both"),
    location: text("location").notNull(),
    startDate: date("start_date").notNull(),
    endDate: date("end_date"),
    highlightsJson: jsonb("highlights_json")
      .$type<ExperienceHighlights>()
      .notNull(),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (table) => [index("experiences_sort_order_idx").on(table.sortOrder)]
);

export const playgroundItems = pgTable(
  "playground_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    demoType: demoTypeEnum("demo_type").notNull(),
    previewUrl: text("preview_url"),
    sourceUrl: text("source_url"),
    isVisible: boolean("is_visible").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("playground_items_slug_uidx").on(table.slug),
    index("playground_items_visible_created_idx").on(
      table.isVisible,
      table.createdAt
    ),
  ]
);

export const contactInquiries = pgTable(
  "contact_inquiries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    senderName: text("sender_name").notNull(),
    senderEmail: text("sender_email").notNull(),
    inquiryType: inquiryTypeEnum("inquiry_type").notNull(),
    budgetRange: text("budget_range"),
    message: text("message").notNull(),
    status: inquiryStatusEnum("status").notNull().default("new"),
    ipHash: text("ip_hash").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("contact_inquiries_status_created_idx").on(
      table.status,
      table.createdAt
    ),
  ]
);

export const projectsRelations = relations(projects, ({ many }) => ({
  projectTags: many(projectTags),
  metrics: many(projectMetrics),
}));

export const tagsRelations = relations(tags, ({ many }) => ({
  projectTags: many(projectTags),
}));

export const projectTagsRelations = relations(projectTags, ({ one }) => ({
  project: one(projects, {
    fields: [projectTags.projectId],
    references: [projects.id],
  }),
  tag: one(tags, {
    fields: [projectTags.tagId],
    references: [tags.id],
  }),
}));

export const projectMetricsRelations = relations(projectMetrics, ({ one }) => ({
  project: one(projects, {
    fields: [projectMetrics.projectId],
    references: [projects.id],
  }),
}));

export type ProjectRow = typeof projects.$inferSelect;
export type TagRow = typeof tags.$inferSelect;
export type ProjectMetricRow = typeof projectMetrics.$inferSelect;
export type ExperienceRow = typeof experiences.$inferSelect;
export type PlaygroundItemRow = typeof playgroundItems.$inferSelect;
export type ContactInquiryRow = typeof contactInquiries.$inferSelect;
