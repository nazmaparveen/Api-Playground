import { apiClients } from "../config/apiClients";

/* ------------------------- Profile DTOs ------------------------- */
export interface CreateProfileDto {
  name: string;
  email: string;
  education?: string;
  links?: Record<string, any>; // e.g. { github: "...", linkedin: "..." }
}

export interface UpdateProfileDto {
  name?: string;
  email?: string;
  education?: string;
  links?: Record<string, any>;
}

/* ------------------------- Project DTOs ------------------------- */
export interface CreateProjectDto {
  title: string;
  description?: string;
  skills: string[]; // e.g. ["React", "NestJS"]
  link?: string;
  profileId: number;
}

export interface UpdateProjectDto {
  title?: string;
  description?: string;
  skills?: string[];
  link?: string;
  profileId?: number;
}

/* ------------------------- Profiles API ------------------------- */
export const createProfileAPI = (data: CreateProfileDto): Promise<any> =>
  apiClients("/profiles", "POST", data);

export const listProfilesAPI = (): Promise<any> =>
  apiClients("/profiles", "GET");

export const getProfileAPI = (id: number): Promise<any> =>
  apiClients(`/profiles/${id}`, "GET");

export const updateProfileAPI = (
  id: number,
  data: UpdateProfileDto
): Promise<any> => apiClients(`/profiles/${id}`, "PATCH", data);

export const deleteProfileAPI = (id: number): Promise<any> =>
  apiClients(`/profiles/${id}`, "DELETE");

/* ------------------------- Projects API ------------------------- */
export const createProjectAPI = (data: CreateProjectDto): Promise<any> =>
  apiClients("/projects", "POST", data);

export const listProjectsAPI = (): Promise<any> =>
  apiClients("/projects", "GET");

export const getProjectAPI = (id: number): Promise<any> =>
  apiClients(`/projects/${id}`, "GET");

export const updateProjectAPI = (
  id: number,
  data: UpdateProjectDto
): Promise<any> => apiClients(`/projects/${id}`, "PATCH", data);

export const deleteProjectAPI = (id: number): Promise<any> =>
  apiClients(`/projects/${id}`, "DELETE");
