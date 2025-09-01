import {
  users,
  familyMembers,
  books,
  bookRequests,
  recordings,
  type User,
  type UpsertUser,
  type FamilyMember,
  type InsertFamilyMember,
  type Book,
  type BookRequest,
  type InsertBookRequest,
  type Recording,
  type InsertRecording,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Family member operations
  getFamilyMembers(userId: string): Promise<FamilyMember[]>;
  createFamilyMember(userId: string, member: InsertFamilyMember): Promise<FamilyMember>;
  updateFamilyMember(id: string, member: Partial<InsertFamilyMember>): Promise<FamilyMember>;
  deleteFamilyMember(id: string): Promise<void>;
  
  // Book operations
  getBooks(): Promise<Book[]>;
  getBook(id: string): Promise<Book | undefined>;
  
  // Book request operations
  getBookRequests(userId: string): Promise<BookRequest[]>;
  createBookRequest(userId: string, request: InsertBookRequest): Promise<BookRequest>;
  updateBookRequestStatus(id: string, status: string): Promise<BookRequest>;
  
  // Recording operations
  getRecordings(userId: string): Promise<Recording[]>;
  createRecording(recording: InsertRecording): Promise<Recording>;
  getRecording(id: string): Promise<Recording | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Family member operations
  async getFamilyMembers(userId: string): Promise<FamilyMember[]> {
    return db.select().from(familyMembers).where(eq(familyMembers.userId, userId));
  }

  async createFamilyMember(userId: string, member: InsertFamilyMember): Promise<FamilyMember> {
    const [familyMember] = await db
      .insert(familyMembers)
      .values({ ...member, userId })
      .returning();
    return familyMember;
  }

  async updateFamilyMember(id: string, member: Partial<InsertFamilyMember>): Promise<FamilyMember> {
    const [familyMember] = await db
      .update(familyMembers)
      .set(member)
      .where(eq(familyMembers.id, id))
      .returning();
    return familyMember;
  }

  async deleteFamilyMember(id: string): Promise<void> {
    await db.delete(familyMembers).where(eq(familyMembers.id, id));
  }

  // Book operations
  async getBooks(): Promise<Book[]> {
    return db.select().from(books).where(eq(books.isActive, true));
  }

  async getBook(id: string): Promise<Book | undefined> {
    const [book] = await db.select().from(books).where(eq(books.id, id));
    return book;
  }

  // Book request operations
  async getBookRequests(userId: string): Promise<BookRequest[]> {
    return db.select().from(bookRequests)
      .where(eq(bookRequests.userId, userId))
      .orderBy(desc(bookRequests.createdAt));
  }

  async createBookRequest(userId: string, request: InsertBookRequest): Promise<BookRequest> {
    const [bookRequest] = await db
      .insert(bookRequests)
      .values({ ...request, userId })
      .returning();
    return bookRequest;
  }

  async updateBookRequestStatus(id: string, status: string): Promise<BookRequest> {
    const [bookRequest] = await db
      .update(bookRequests)
      .set({ status })
      .where(eq(bookRequests.id, id))
      .returning();
    return bookRequest;
  }

  // Recording operations
  async getRecordings(userId: string): Promise<Recording[]> {
    return db.select({
      id: recordings.id,
      bookRequestId: recordings.bookRequestId,
      title: recordings.title,
      duration: recordings.duration,
      fileUrl: recordings.fileUrl,
      thumbnailUrl: recordings.thumbnailUrl,
      transcription: recordings.transcription,
      isProcessed: recordings.isProcessed,
      createdAt: recordings.createdAt,
    })
    .from(recordings)
    .innerJoin(bookRequests, eq(recordings.bookRequestId, bookRequests.id))
    .where(eq(bookRequests.userId, userId))
    .orderBy(desc(recordings.createdAt));
  }

  async createRecording(recording: InsertRecording): Promise<Recording> {
    const [newRecording] = await db
      .insert(recordings)
      .values(recording)
      .returning();
    return newRecording;
  }

  async getRecording(id: string): Promise<Recording | undefined> {
    const [recording] = await db.select().from(recordings).where(eq(recordings.id, id));
    return recording;
  }
}

export const storage = new DatabaseStorage();
