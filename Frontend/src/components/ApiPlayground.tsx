import React, { useState, useEffect } from 'react';
import { Search, ExternalLink, Github, Linkedin, Globe } from 'lucide-react';
import { listProjectsAPI, listProfilesAPI } from '../api/playground';

interface Profile {
  id: number;
  name: string;
  email: string;
  education?: string;
  links?: Record<string, string>;
}

interface Project {
  id: number;
  title: string;
  description?: string;
  skills: string[];
  link?: string;
  profileId: number;
}

const APIPlayground: React.FC = () => {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 🔹 Fetch profile
        const profilesData = await listProfilesAPI();
        if (profilesData && profilesData.length > 0) {
          setProfile(profilesData[0]); // take first profile
        }

        // 🔹 Fetch projects
        const projectsData = await listProjectsAPI();
        const normalizedProjects: Project[] = projectsData.map((p: any) => ({
          ...p,
          skills: Array.isArray(p.skills) ? p.skills : [],
        }));

        setProjects(normalizedProjects);
        setFilteredProjects(normalizedProjects);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const lowerSearch = searchTerm.toLowerCase();
    const filtered = projects.filter((project) =>
      project.skills.some((skill) =>
        skill.toLowerCase().includes(lowerSearch)
      )
    );
    setFilteredProjects(filtered);
  }, [searchTerm, projects]);

  const renderLinkButton = (type: string, url: string) => {
    const getIcon = () => {
      switch (type.toLowerCase()) {
        case 'github':
          return <Github className="w-4 h-4" />;
        case 'linkedin':
          return <Linkedin className="w-4 h-4" />;
        case 'portfolio':
          return <Globe className="w-4 h-4" />;
        default:
          return <ExternalLink className="w-4 h-4" />;
      }
    };

    const getButtonStyle = () => {
      switch (type.toLowerCase()) {
        case 'github':
          return 'bg-blue-600 hover:bg-blue-700 text-white';
        case 'linkedin':
          return 'bg-blue-500 hover:bg-blue-600 text-white';
        case 'portfolio':
          return 'bg-gray-600 hover:bg-gray-700 text-white';
        default:
          return 'bg-gray-500 hover:bg-gray-600 text-white';
      }
    };

    return (
      <button
        key={type}
        className={`inline-flex items-center gap-2 px-4 py-2 rounded-md font-medium transition-colors ${getButtonStyle()}`}
        onClick={() => window.open(url, '_blank')}
      >
        {getIcon()}
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </button>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">My API Playground</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Profile Info Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Profile Info:</h2>

            {profile ? (
              <div className="space-y-4">
                <div>
                  <span className="font-medium text-gray-700">Name: </span>
                  <span className="text-gray-600">{profile.name}</span>
                </div>

                <div>
                  <span className="font-medium text-gray-700">Email: </span>
                  <span className="text-gray-600">{profile.email}</span>
                </div>

                {profile.education && (
                  <div>
                    <span className="font-medium text-gray-700">Education: </span>
                    <span className="text-gray-600">{profile.education}</span>
                  </div>
                )}

                {profile.links && Object.keys(profile.links).length > 0 && (
                  <div>
                    <span className="font-medium text-gray-700 block mb-3">Links:</span>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(profile.links).map(([type, url]) =>
                        renderLinkButton(type, url)
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-gray-500">Loading profile...</p>
            )}
          </div>

          {/* Projects Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Projects:</h2>

            {/* Search Bar */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Projects by Skill:
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Next.js"
                  className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* Projects List */}
            <div className="space-y-4">
              {filteredProjects.length > 0 ? (
                filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      {project.title}
                    </h3>

                    {project.description && (
                      <p className="text-gray-600 text-sm mb-3">
                        {project.description}
                      </p>
                    )}

                    <div className="mb-3">
                      <span className="text-sm font-medium text-gray-700">Skills: </span>
                      <span className="text-sm text-gray-600">
                        {project.skills.join(', ')}
                      </span>
                    </div>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        <ExternalLink className="w-4 h-4" />
                        {project.link}
                      </a>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-500">
                    {searchTerm
                      ? `No projects found matching "${searchTerm}"`
                      : 'No projects available'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default APIPlayground;
