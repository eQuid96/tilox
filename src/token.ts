export enum TokenType {
  //Single chars
  LEFT_PAREN = 0,
  RIGHT_PAREN = 1,
  LEFT_BRACE = 2,
  RIGHT_BRACE = 3,
  COMMA = 4,
  DOT = 5,
  MINUS = 6,
  PLUS = 7,
  SEMICOLON = 8,
  SLASH = 9,
  START = 10,
  // One or more chars
  BANG = 11,
  BANG_EQUAL = 12,
  LESS = 13,
  LESS_EQUAL = 14,
  GREATER = 15,
  GREATER_EQUAL = 16,
  EQUAL = 17,
  EQUAL_EQUAL = 18,
  // Literals
  IDENTIFIER = 19,
  STRING = 20,
  NUMBER = 21,

  // Keywords
  AND = 22,
  CLASS = 23,
  ELSE = 24,
  FALSE = 25,
  FUN = 26,
  FOR = 27,
  IF = 28,
  NIL = 29,
  OR = 30,
  PRINT = 31,
  RETURN = 32,
  SUPER = 33,
  THIS = 34,
  TRUE = 35,
  VAR = 36,
  WHILE = 37,

  EOF = 38,
}

export type Token = {
  type: TokenType;
  lexeme: string;
  line: number;
  literal?: string | number;
};

export function Token(
  type: TokenType,
  lexeme: string,
  line: number,
  literal?: string | number,
) {
  return {
    type,
    lexeme,
    line,
    literal,
  };
}
