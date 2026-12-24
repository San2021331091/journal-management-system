import { Injectable, BadRequestException } from '@nestjs/common';

const DEMO_USERS = {
  author:   { id: 1, name: 'Santosh Saha',      email: 'author@demo.journal',   role: 'author',   affiliation: 'Dept. of Computer Science, SUST' },
  reviewer: { id: 2, name: 'Dr. N. Hasan',      email: 'reviewer@demo.journal', role: 'reviewer', affiliation: 'Dept. of Biotechnology, Sample Medical College' },
  editor:   { id: 3, name: 'Prof. Dr. A. Rahman', email: 'editor@demo.journal', role: 'editor',   affiliation: 'Editor-in-Chief, Journal of Science & Technology' },
};

@Injectable()
export class AuthService {
  /** Demo login: returns a demo user + token for the chosen role.
   *  Replace with real registration/login (bcrypt + JWT) for production. */
  demoLogin(role: string) {
    const user = (DEMO_USERS as any)[role];
    if (!user) throw new BadRequestException('role must be author, reviewer or editor');
    return { user, token: `demo-token-${role}` };
  }
}
