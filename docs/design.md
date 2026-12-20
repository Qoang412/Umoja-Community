

\# Full-Stack Software Engineering

\# Week 1: Core Design Document



\## 1. User Stories



1\. As a user, I want to register an account so that I can access the platform.

2\. As a user, I want to log in so that I can access my profile.

3\. As a user, I want to create a community so that people can connect.

4\. As a user, I want to search for communities by name so that I can discover relevant groups.

5\. As a user, I want to view community details so that I understand its purpose.

6\. As a user, I want to join communities so that I can participate in activities.

7\. As a community owner, I want to manage my community so that it remains organized.

8\. As an administrator, I want to manage users and communities so that the platform remains secure.



\## 2. Roles



\### Platform-Level Roles



\- ADMIN: Manages the entire platform, users and communities.

\- USER: Registers, logs in, creates and joins communities.



\### Community-Level Roles



\- OWNER: Creates and manages a community.

\- MODERATOR: Helps manage community activities and members.

\- MEMBER: Participates in community discussions and activities.



\## 3. Entities



\### User

\- id: Unique user identifier.

\- name: Full name.

\- email: User email address.

\- password: Hashed password.

\- role: Platform role.

\- createdAt: Account creation date.



\### Community

\- id: Unique community identifier.

\- name: Community name.

\- description: Community description.

\- type: Community category.

\- createdAt: Community creation date.



\### Membership

\- id: Unique membership identifier.

\- userId: User identifier.

\- communityId: Community identifier.

\- role: Community-level role.

\- joinedAt: Date of joining.



\### Post

\- id: Unique post identifier.

\- userId: Author identifier.

\- communityId: Community identifier.

\- title: Post title.

\- content: Post content.

\- createdAt: Post creation date.



\### Comment

\- id: Unique comment identifier.

\- postId: Related post identifier.

\- userId: Comment author identifier.

\- content: Comment text.

\- createdAt: Comment creation date.



\## 4. API



| Method | Endpoint | Description |

|---|---|---|

| POST | /api/auth/register | Register a user |

| POST | /api/auth/login | Log in a user |

| GET | /api/communities | Get all communities |

| GET | /api/communities?search=name | Search communities by name |

| GET | /api/communities/:id | Get one community |

| POST | /api/communities | Create a community |

| POST | /api/communities/:id/join | Join a community |

| GET | /api/users/:id | Get user details |

| GET | /api/communities/:id/members | Get community members |

| POST | /api/communities/:id/posts | Create a post |



\## Implementation Notes



The Week 1 Communities Module stores communities in an in-memory array inside CommunitiesService.



Data is lost when the server restarts.



In the next development phase, MongoDB will replace the in-memory storage implementation while keeping the controller unchanged.



