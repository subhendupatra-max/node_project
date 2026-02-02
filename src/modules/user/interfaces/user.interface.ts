export interface IUserAttributes {
  id: number;
  uuid: string;
  unique_id: string;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  mobile_number: string;
  password: string;
  is_active: boolean;
  is_approve: boolean;
  is_branding: boolean;
  verification_code?: string;
  created_by?: number;
  registration_step: number;
  fcm_token?: string;
  is_registered: boolean;
  is_online: boolean;
  last_login_at?: Date;
  last_logout_at?: Date;
  mobile_number_verified_at?: Date;
  level: number;
  is_available: boolean;
  is_password_updated: boolean;
  password_updated_at?: Date;
  session_id?: string;
  attempts_left: number;
  locked_at?: Date;
  attempt_at?: Date;
  is_ticket_accessed: boolean;
  is_blocked: boolean;
  is_mail_sent: boolean;
}

export interface IUserCreationAttributes extends Omit<IUserAttributes, "id"> {}

export interface UserQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  is_active?: boolean;
  is_approve?: boolean;
}
