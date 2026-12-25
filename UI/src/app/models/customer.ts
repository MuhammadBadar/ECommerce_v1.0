export interface CustomerRegistrationRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface CustomerRegistrationResponse {
  id: string;
  message: string;
  fullName: string;
  email: string;
}


