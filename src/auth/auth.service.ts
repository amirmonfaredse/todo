import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UserService } from "src/user/user.service";
const bcrypt = require("bcryptjs");
@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService
  ) {}
  async signIn(
    username: string,
    password: string
  ): Promise<{ access_token: string }> {
    const user = await this.userService.findUserByUserName(username);
    const passCompare = bcrypt.compareSync(password, user.password);
    if (!passCompare) throw new UnauthorizedException();

    const payload = { sub: user.id, username: user.username };

    return {
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
