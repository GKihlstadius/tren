declare module 'firebase/app' {
  export interface FirebaseApp {
    name: string;
    options: Record<string, any>;
  }
  export function initializeApp(config: Record<string, any>): FirebaseApp;
  export function getApp(name?: string): FirebaseApp;
}

declare module 'firebase/auth' {
  import type { FirebaseApp } from 'firebase/app';
  
  export interface User {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
    emailVerified: boolean;
    isAnonymous: boolean;
    metadata: {
      creationTime?: string;
      lastSignInTime?: string;
    };
    providerData: any[];
    refreshToken: string;
    tenantId: string | null;
    delete(): Promise<void>;
    getIdToken(forceRefresh?: boolean): Promise<string>;
    getIdTokenResult(forceRefresh?: boolean): Promise<any>;
    reload(): Promise<void>;
    toJSON(): object;
  }
  
  export interface UserCredential {
    user: User;
    providerId: string | null;
    operationType: string | null;
  }
  
  export class GoogleAuthProvider {
    constructor();
    static PROVIDER_ID: string;
    static credential(idToken?: string | null, accessToken?: string | null): any;
    addScope(scope: string): void;
    setCustomParameters(params: Record<string, any>): void;
  }
  
  export function getAuth(app?: FirebaseApp): any;
  export function signInWithPopup(auth: any, provider: any): Promise<UserCredential>;
  export function signInWithEmailAndPassword(auth: any, email: string, password: string): Promise<UserCredential>;
  export function createUserWithEmailAndPassword(auth: any, email: string, password: string): Promise<UserCredential>;
  export function signOut(auth: any): Promise<void>;
  export function updateProfile(user: User, profile: { displayName?: string; photoURL?: string }): Promise<void>;
  export function onAuthStateChanged(auth: any, callback: (user: User | null) => void): () => void;
}

declare module 'firebase/firestore' {
  import type { FirebaseApp } from 'firebase/app';
  
  export interface Timestamp {
    seconds: number;
    nanoseconds: number;
    toDate(): Date;
    toMillis(): number;
    isEqual(other: Timestamp): boolean;
    valueOf(): string;
  }
  
  export namespace Timestamp {
    function now(): Timestamp;
    function fromDate(date: Date): Timestamp;
    function fromMillis(milliseconds: number): Timestamp;
  }
  
  export interface DocumentData {
    [field: string]: any;
  }
  
  export interface QueryDocumentSnapshot<T = DocumentData> {
    id: string;
    exists: boolean;
    data(): T;
  }
  
  export interface DocumentSnapshot<T = DocumentData> {
    id: string;
    exists(): boolean;
    data(): T | undefined;
  }
  
  export interface QuerySnapshot<T = DocumentData> {
    docs: QueryDocumentSnapshot<T>[];
    empty: boolean;
    size: number;
    forEach(callback: (doc: QueryDocumentSnapshot<T>) => void): void;
  }
  
  export interface DocumentReference<T = DocumentData> {
    id: string;
    path: string;
  }
  
  export interface CollectionReference<T = DocumentData> extends DocumentReference<T> {}
  
  export interface Query<T = DocumentData> {}
  
  export function getFirestore(app?: FirebaseApp): any;
  export function collection(firestore: any, path: string, ...pathSegments: string[]): CollectionReference;
  export function doc(firestore: any, path: string, ...pathSegments: string[]): DocumentReference;
  export function setDoc<T>(reference: DocumentReference<T>, data: T, options?: { merge?: boolean }): Promise<void>;
  export function getDoc<T>(reference: DocumentReference<T>): Promise<DocumentSnapshot<T>>;
  export function getDocs<T>(query: Query<T>): Promise<QuerySnapshot<T>>;
  export function addDoc<T>(reference: CollectionReference<T>, data: T): Promise<DocumentReference<T>>;
  export function updateDoc<T>(reference: DocumentReference<T>, data: Partial<T>): Promise<void>;
  export function deleteDoc(reference: DocumentReference): Promise<void>;
  export function query<T>(reference: CollectionReference<T> | Query<T>, ...constraints: any[]): Query<T>;
  export function where(field: string, opStr: string, value: any): any;
  export function orderBy(field: string, direction?: 'asc' | 'desc'): any;
  export function limit(n: number): any;
  export function serverTimestamp(): any;
}

declare module 'firebase/storage' {
  import type { FirebaseApp } from 'firebase/app';
  
  export interface StorageReference {
    name: string;
    fullPath: string;
    bucket: string;
  }
  
  export interface UploadResult {
    ref: StorageReference;
    metadata: any;
  }
  
  export function getStorage(app?: FirebaseApp): any;
  export function ref(storage: any, path: string): StorageReference;
  export function uploadBytes(ref: StorageReference, data: Blob | Uint8Array | ArrayBuffer): Promise<UploadResult>;
  export function getDownloadURL(ref: StorageReference): Promise<string>;
  export function deleteObject(ref: StorageReference): Promise<void>;
}
