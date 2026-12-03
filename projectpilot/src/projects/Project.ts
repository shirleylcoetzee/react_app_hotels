export interface ProjectInitializer {
  id?: number;
  hotelName?: string;
  hotelDescription?: string;
  imageUrl?: string;
  pax?: number;
  startDate?: Date | string;
  endDate?: Date | string;
  pricePerNight?: number;
  isPaid?: boolean;
}

export class Project {
  id: number | undefined;
  hotelName: string = '';
  hotelDescription: string = '';
  imageUrl: string = '';
  pax: number = 0;
  startDate: Date = new Date();
  endDate: Date = new Date();
  pricePerNight: number = 0;
  isPaid: boolean = false;
  get isNew(): boolean {
    return this.id === undefined;
  }

  constructor(initializer?: ProjectInitializer) {
    if (!initializer) return;
    if (initializer.id) this.id = initializer.id;
    if (initializer.hotelName) this.hotelName = initializer.hotelName;
    if (initializer.hotelDescription)
      this.hotelDescription = initializer.hotelDescription;
    if (initializer.imageUrl) this.imageUrl = initializer.imageUrl;
    if (initializer.pax) this.pax = initializer.pax;
    if (initializer.startDate)
      this.startDate = new Date(initializer.startDate);
    if (initializer.endDate) this.endDate = new Date(initializer.endDate);
    if (initializer.pricePerNight) this.pricePerNight = initializer.pricePerNight;
    if (initializer.isPaid) this.isPaid = initializer.isPaid;
  }
}