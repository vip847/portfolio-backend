# Viplao Itankar - Personal Portfolio & Dynamic Admin CMS

A full-stack, highly modular personal portfolio application. This project features a responsive frontend built to showcase professional experience and a secure, strictly-typed REST API backend that acts as a custom Content Management System (CMS).

The architecture allows for real-time updates to projects, experience, technical skills, and resume files without ever needing to touch the source code or redeploy the application.

## 🚀 Tech Stack

### Frontend (Web)

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **State Management:** React Hooks

### Backend (REST API)

- **Framework:** NestJS
- **Language:** TypeScript
- **Database:** MongoDB (via Mongoose)
- **Authentication:** Passport.js (JWT Strategy), bcryptjs
- **Validation:** class-validator, class-transformer
- **Storage:** Cloudinary SDK (with Multer for stream processing)

---

## ✨ Key Features

- **Dynamic Content Engine:** All portfolio data (Projects, Experience, Tech Stack, and Global Profile) is fetched from the database, ensuring the public-facing site is always up to date.
- **Secure Admin Dashboard:** A fully responsive, tabbed control panel protected by JSON Web Tokens (JWT).
- **Automated Media Management:** Direct-to-Cloudinary uploads for avatar images and PDF resumes. The backend automatically detects file replacements and deletes orphaned assets from the cloud to save space.
- **Strict Runtime Validation:** Incoming API requests are sanitized and validated against strict DTOs (Data Transfer Objects) before processing, preventing bad data from entering the database.

---

## 🛠️ Getting Started (Local Development)

This project is split into two separate repositories/folders: the Next.js Frontend and the NestJS Backend. You will need to run both concurrently for the Admin CMS to function.

### Prerequisites

- Node.js (v18+ recommended)
- A MongoDB cluster (e.g., MongoDB Atlas)
- A Cloudinary account

### 1. Backend Setup (NestJS)

#### Navigate to the backend directory

```bash
cd portfolio-api
```

#### Install Dependencies

```bash
# install packages
$ npm install
```

#### Create a .env file in the root of the backend directory and add your keys

```code
# Database
MONGODB_URI="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/portfolio?retryWrites=true&w=majority"

# Security
JWT_SECRET="your_super_secret_jwt_key"
PORT=3000

# Cloudinary
CLOUDINARY_CLOUD_NAME="your_cloud_name"
CLOUDINARY_API_KEY="your_api_key"
CLOUDINARY_API_SECRET="your_api_secret"

# CORS
CORS_WHITELIST_ORIGIN=http://localhost:3000, http://localhost:3001, http://localhost:8081
CORS_METHODS=GET,HEAD,PUT,PATCH,POST,DELETE
CORS_ALLOWED_HEADERS=Content-Type, Accept, Authorization
```

#### Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

#### Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
#deploy the project
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## 📂 API Architecture Overview

| Module         | Endpoint        | Methods                        | Protection         | Description                                      |
| :------------- | :-------------- | :----------------------------- | :----------------- | :----------------------------------------------- |
| **Auth**       | `/auth/login`   | `POST`                         | Public             | Returns JWT access token.                        |
| **Profile**    | `/profile`      | `GET`, `PUT`                   | `PUT` is Protected | Upserts global profile data & auto-cleans media. |
| **Projects**   | `/projects`     | `GET`, `POST`, `PUT`, `DELETE` | Mutators Protected | Manages portfolio projects and nested tags.      |
| **Experience** | `/experience`   | `GET`, `POST`, `PUT`, `DELETE` | Mutators Protected | Manages work/education history.                  |
| **Tech**       | `/tech`         | `GET`, `POST`, `PUT`, `DELETE` | Mutators Protected | Manages technical skills by category.            |
| **Upload**     | `/admin/upload` | `POST`                         | Protected          | Streams raw `multipart/form-data` to Cloudinary. |

---

## 👨‍💻 Author

### Viplao Itankar

- Software Developer | Network Administrator
- Contact: [Mail](mailto:viplaoitankar26@gmail.com)

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
