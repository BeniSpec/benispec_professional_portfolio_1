import type { Certificate } from "@/types/certificate";
import { SEED_CERTIFICATES } from "@/data/certificates.seed";

const STORAGE_KEY = "benat_portfolio_certificates";

/**
 * Owns the certificate list and its persistence in localStorage.
 * Kept separate from rendering code so the gallery and admin panel
 * both read and write through one source of truth.
 */
export class CertificateStore {
  private certificates: Certificate[];
  private listeners: Array<(certificates: Certificate[]) => void> = [];

  constructor() {
    this.certificates = this.load();
  }

  getAll(): readonly Certificate[] {
    return this.certificates;
  }

  add(certificate: Certificate): void {
    this.certificates = [certificate, ...this.certificates];
    this.persist();
  }

  remove(id: string): void {
    this.certificates = this.certificates.filter((c) => c.id !== id);
    this.persist();
  }

  replaceAll(certificates: Certificate[]): void {
    this.certificates = certificates;
    this.persist();
  }

  /** Subscribe to changes; returns an unsubscribe function. */
  onChange(listener: (certificates: Certificate[]) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private persist(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.certificates));
    } catch (error) {
      console.error("Could not save certificates to this browser:", error);
      throw new Error(
        "Your browser couldn't save that certificate (storage might be full). Try exporting your list and removing older entries.",
      );
    }
    this.notify();
  }

  private notify(): void {
    for (const listener of this.listeners) listener(this.certificates);
  }

  private load(): Certificate[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [...SEED_CERTIFICATES];
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as Certificate[]) : [...SEED_CERTIFICATES];
    } catch (error) {
      console.error("Could not read saved certificates, falling back to defaults:", error);
      return [...SEED_CERTIFICATES];
    }
  }
}
