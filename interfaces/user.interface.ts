export interface Permission {
  id: number;
  name: string;
  codename: string;
}
export interface Group {
  id: number;
  name: string;
  permission: Permission[];
}

export interface User {
  id: number;
  email: string;
  full_name: string;
  is_email_verified: boolean;
  profile_pic: string;
  created_at: string;
  updated_at: string;
  is_staff: boolean;
  admin: boolean;
  is_approved: boolean;
  location: string;
  institutes: any[];
  permission: Permission[];
  groups: Group[];
  status: string;
}

export interface UserProfile {
  name: string;
  email: string;
  dateAdded: string;
  institute: string;
  location: string;
  status: string;
}
