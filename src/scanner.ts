import { Tilox } from "./tilox.js";
import { Token, TokenType } from "./token.js";
import { isDigit, isAlpha, isAlphaNumeric } from "./utils.js";

export class Scanner {
  private start: number = 0;
  private current: number = 0;
  private line: number = 0;
  public constructor(private readonly source: string) {}

  public scanTokens(): Token[] {
    const tokens: Token[] = [];

    while (!this.isAtEnd()) {
      this.start = this.current;
      // continue to read tokens
      const char = this.advance();
      switch (char) {
        case "(":
          this.addToken(TokenType.LEFT_PAREN, tokens);
          break;
        case ")":
          this.addToken(TokenType.RIGHT_PAREN, tokens);
          break;
        case "{":
          this.addToken(TokenType.LEFT_BRACE, tokens);
          break;
        case "}":
          this.addToken(TokenType.RIGHT_BRACE, tokens);
          break;
        case ",":
          this.addToken(TokenType.COMMA, tokens);
          break;
        case ".":
          this.addToken(TokenType.DOT, tokens);
          break;
        case "-":
          this.addToken(TokenType.MINUS, tokens);
          break;
        case "+":
          this.addToken(TokenType.PLUS, tokens);
          break;
        case "*":
          this.addToken(TokenType.START, tokens);
          break;
        case ";":
          this.addToken(TokenType.SEMICOLON, tokens);
          break;

        case "!":
          this.addToken(
            this.match("=") ? TokenType.BANG_EQUAL : TokenType.BANG,
            tokens,
          );
          break;
        case "=":
          this.addToken(
            this.match("=") ? TokenType.EQUAL_EQUAL : TokenType.EQUAL,
            tokens,
          );
          break;
        case "<":
          this.addToken(
            this.match("=") ? TokenType.LESS_EQUAL : TokenType.LESS,
            tokens,
          );
          break;
        case ">":
          this.addToken(
            this.match("=") ? TokenType.GREATER : TokenType.GREATER_EQUAL,
            tokens,
          );
          break;

        case "/":
          if (this.match("/")) {
            // Entered a double slash comments, just skip all the content
            while (this.peek() != "\n" && !this.isAtEnd()) {
              this.advance();
            }
          } else {
            this.addToken(TokenType.SLASH, tokens);
          }
          break;

        case '"':
          this.stringLiteral(tokens);
          break;

        case " ":
        case "\r":
        case "\t":
          // Ignore white spaces
          break;

        case "\n":
          this.line++;
          break;

        default:
          if (isDigit(char)) {
            this.numberLiteral(tokens);
          } else if (isAlpha(char)) {
            this.identifier(tokens);
          } else {
            Tilox.error(this.line, "Unexpected character", char);
          }
          break;
      }
    }

    tokens.push(Token(TokenType.EOF, "", this.line));
    return tokens;
  }

  private addToken(type: TokenType, tokens: Token[]) {
    const text = this.source.substring(this.start, this.current);
    const token = Token(type, text, this.line);
    tokens.push(token);
  }

  private stringLiteral(tokens: Token[]) {
    while (this.peek() !== '"' && !this.isAtEnd()) {
      if (this.peek() === "\n") {
        this.line++;
      }
      this.advance();
    }

    if (this.isAtEnd()) {
      Tilox.error(this.line, "Unterminated string literal");
      return;
    }

    this.advance();

    const value = this.source.substring(this.start + 1, this.current - 1);
    tokens.push(Token(TokenType.STRING, value, this.line, value));
  }

  private numberLiteral(tokens: Token[]) {
    while (isDigit(this.peek())) {
      this.advance();
    }

    if (this.peek() === "." && isDigit(this.peekNext())) {
      //Continue for floating number
      this.advance();

      while (isDigit(this.peek())) {
        this.advance();
      }
    }

    const numberText = this.source.substring(this.start, this.current);
    const numberValue = Number(numberText);

    tokens.push(Token(TokenType.NUMBER, numberText, this.line, numberValue));
  }

  private identifier(tokens: Token[]) {
    while (isAlphaNumeric(this.peek())) {
      this.advance();
    }

    const text = this.source.substring(this.start, this.current);

    const reservedType = ReservedKeywords[text];
    if (reservedType !== undefined) {
      tokens.push(Token(reservedType, text, this.line));
      return;
    }

    tokens.push(Token(TokenType.IDENTIFIER, text, this.line));
  }

  private advance() {
    return this.source.charAt(this.current++);
  }

  private match(expected: string): boolean {
    if (this.isAtEnd()) {
      return false;
    }
    const current = this.source.charAt(this.current);
    if (current !== expected) {
      return false;
    }
    this.current++;
    return true;
  }

  private peek(): string {
    if (this.isAtEnd()) {
      return "\0";
    }
    return this.source.charAt(this.current);
  }

  private peekNext(): string {
    if (this.current + 1 >= this.source.length) {
      return "\0";
    }
    return this.source.charAt(this.current + 1);
  }

  private isAtEnd(): boolean {
    return this.current >= this.source.length;
  }
}

const ReservedKeywords: Record<string, TokenType> = {
  and: TokenType.AND,
  class: TokenType.CLASS,
  else: TokenType.ELSE,
  fase: TokenType.FALSE,
  for: TokenType.FOR,
  fun: TokenType.FUN,
  if: TokenType.IF,
  nil: TokenType.NIL,
  or: TokenType.OR,
  print: TokenType.PRINT,
  return: TokenType.RETURN,
  super: TokenType.SUPER,
  this: TokenType.THIS,
  true: TokenType.TRUE,
  var: TokenType.VAR,
  while: TokenType.WHILE,
};
