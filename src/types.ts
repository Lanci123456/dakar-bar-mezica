/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: 'kava' | 'pijace' | 'pivo_vino' | 'koktajli' | 'prigrizki';
  description?: string;
  isPopular?: boolean;
}

export interface DakarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'dj_party' | 'acoustic' | 'sport' | 'theme';
  description: string;
  image: string;
  status: 'past' | 'upcoming';
  features?: string[];
}

export interface TableReservation {
  id: string;
  tableNumber: number;
  seats: number;
  zone: 'notranjost' | 'bar' | 'terasa';
  status: 'free' | 'reserved';
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  source: string;
  date: string;
}
