import type { FediDBInstance, FediDBFederation } from '../types';

export class FediDBService {
  /**
   * Fetch instance information from FediDB
   * DISABLED: The FediDB API is currently unavailable or returns HTML.
   */
  static async getInstance(_domain: string): Promise<FediDBInstance | null> {
    console.warn('[FediDB] Service disabled: API is currently unavailable');
    return null;
  }

  /**
   * Fetch federation data (peers, blocks) from FediDB
   * DISABLED: The FediDB API is currently unavailable or returns HTML.
   */
  static async getFederation(_domain: string): Promise<FediDBFederation | null> {
    console.warn('[FediDB] Service disabled: API is currently unavailable');
    return null;
  }

  /**
   * Get complete instance data from FediDB
   */
  static async getCompleteData(domain: string): Promise<{
    instance: FediDBInstance | null;
    federation: FediDBFederation | null;
  }> {
    const [instance, federation] = await Promise.all([
      this.getInstance(domain),
      this.getFederation(domain)
    ]);

    return { instance, federation };
  }
}
