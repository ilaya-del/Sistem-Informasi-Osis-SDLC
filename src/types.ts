/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Member {
  id: string;
  name: string;
  position: string;
  class: string;
}

export interface Program {
  id: string;
  title: string;
  description: string;
  category: string;
}

export interface Activity {
  id: string;
  title: string;
  date: string;
  location: string;
}

export type ViewType = 'dashboard' | 'members' | 'proker' | 'activities';
