import { sql, relations } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  boolean,
  integer,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  familyName: varchar("family_name"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Family members table
export const familyMembers = pgTable("family_members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name").notNull(),
  relationship: varchar("relationship").notNull(), // "grandparent", "aunt", "uncle", etc.
  email: varchar("email"),
  phone: varchar("phone"),
  address: text("address"),
  city: varchar("city"),
  state: varchar("state"),
  zipCode: varchar("zip_code"),
  country: varchar("country").default("United States"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Books catalog
export const books = pgTable("books", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  author: varchar("author").notNull(),
  description: text("description"),
  ageRange: varchar("age_range"), // "0-3", "3-6", "6-9", etc.
  genre: varchar("genre"),
  coverImageUrl: varchar("cover_image_url"),
  pages: integer("pages"),
  readingTimeMinutes: integer("reading_time_minutes"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Book requests/shipments
export const bookRequests = pgTable("book_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  familyMemberId: varchar("family_member_id").notNull().references(() => familyMembers.id, { onDelete: "cascade" }),
  bookId: varchar("book_id").notNull().references(() => books.id),
  status: varchar("status").notNull().default("pending"), // "pending", "shipped", "delivered", "recorded"
  shippedAt: timestamp("shipped_at"),
  deliveredAt: timestamp("delivered_at"),
  trackingNumber: varchar("tracking_number"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Recordings
export const recordings = pgTable("recordings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  bookRequestId: varchar("book_request_id").notNull().references(() => bookRequests.id, { onDelete: "cascade" }),
  title: varchar("title").notNull(),
  duration: integer("duration"), // in seconds
  fileUrl: varchar("file_url").notNull(),
  thumbnailUrl: varchar("thumbnail_url"),
  transcription: text("transcription"),
  isProcessed: boolean("is_processed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  familyMembers: many(familyMembers),
  bookRequests: many(bookRequests),
}));

export const familyMembersRelations = relations(familyMembers, ({ one, many }) => ({
  user: one(users, {
    fields: [familyMembers.userId],
    references: [users.id],
  }),
  bookRequests: many(bookRequests),
}));

export const booksRelations = relations(books, ({ many }) => ({
  bookRequests: many(bookRequests),
}));

export const bookRequestsRelations = relations(bookRequests, ({ one, many }) => ({
  user: one(users, {
    fields: [bookRequests.userId],
    references: [users.id],
  }),
  familyMember: one(familyMembers, {
    fields: [bookRequests.familyMemberId],
    references: [familyMembers.id],
  }),
  book: one(books, {
    fields: [bookRequests.bookId],
    references: [books.id],
  }),
  recordings: many(recordings),
}));

export const recordingsRelations = relations(recordings, ({ one }) => ({
  bookRequest: one(bookRequests, {
    fields: [recordings.bookRequestId],
    references: [bookRequests.id],
  }),
}));

// Insert schemas
export const insertFamilyMemberSchema = createInsertSchema(familyMembers).omit({
  id: true,
  userId: true,
  createdAt: true,
});

export const insertBookRequestSchema = createInsertSchema(bookRequests).omit({
  id: true,
  userId: true,
  status: true,
  shippedAt: true,
  deliveredAt: true,
  trackingNumber: true,
  createdAt: true,
});

export const insertRecordingSchema = createInsertSchema(recordings).omit({
  id: true,
  isProcessed: true,
  createdAt: true,
});

// Types
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type InsertFamilyMember = z.infer<typeof insertFamilyMemberSchema>;
export type FamilyMember = typeof familyMembers.$inferSelect;
export type Book = typeof books.$inferSelect;
export type InsertBookRequest = z.infer<typeof insertBookRequestSchema>;
export type BookRequest = typeof bookRequests.$inferSelect;
export type InsertRecording = z.infer<typeof insertRecordingSchema>;
export type Recording = typeof recordings.$inferSelect;
