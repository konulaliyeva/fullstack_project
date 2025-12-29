
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model Vacancy
 * 
 */
export type Vacancy = $Result.DefaultSelection<Prisma.$VacancyPayload>
/**
 * Model VacancyTranslation
 * 
 */
export type VacancyTranslation = $Result.DefaultSelection<Prisma.$VacancyTranslationPayload>
/**
 * Model VacancyDetail
 * 
 */
export type VacancyDetail = $Result.DefaultSelection<Prisma.$VacancyDetailPayload>
/**
 * Model VacancyDetailTranslation
 * 
 */
export type VacancyDetailTranslation = $Result.DefaultSelection<Prisma.$VacancyDetailTranslationPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const EmploymentType: {
  FULL_TIME: 'FULL_TIME',
  PART_TIME: 'PART_TIME'
};

export type EmploymentType = (typeof EmploymentType)[keyof typeof EmploymentType]


export const JobType: {
  REMOTE: 'REMOTE',
  ON_SITE: 'ON_SITE',
  HYBRID: 'HYBRID'
};

export type JobType = (typeof JobType)[keyof typeof JobType]

}

export type EmploymentType = $Enums.EmploymentType

export const EmploymentType: typeof $Enums.EmploymentType

export type JobType = $Enums.JobType

export const JobType: typeof $Enums.JobType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.vacancy`: Exposes CRUD operations for the **Vacancy** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Vacancies
    * const vacancies = await prisma.vacancy.findMany()
    * ```
    */
  get vacancy(): Prisma.VacancyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.vacancyTranslation`: Exposes CRUD operations for the **VacancyTranslation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VacancyTranslations
    * const vacancyTranslations = await prisma.vacancyTranslation.findMany()
    * ```
    */
  get vacancyTranslation(): Prisma.VacancyTranslationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.vacancyDetail`: Exposes CRUD operations for the **VacancyDetail** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VacancyDetails
    * const vacancyDetails = await prisma.vacancyDetail.findMany()
    * ```
    */
  get vacancyDetail(): Prisma.VacancyDetailDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.vacancyDetailTranslation`: Exposes CRUD operations for the **VacancyDetailTranslation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VacancyDetailTranslations
    * const vacancyDetailTranslations = await prisma.vacancyDetailTranslation.findMany()
    * ```
    */
  get vacancyDetailTranslation(): Prisma.VacancyDetailTranslationDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.2.0
   * Query Engine version: 0c8ef2ce45c83248ab3df073180d5eda9e8be7a3
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    Vacancy: 'Vacancy',
    VacancyTranslation: 'VacancyTranslation',
    VacancyDetail: 'VacancyDetail',
    VacancyDetailTranslation: 'VacancyDetailTranslation'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "vacancy" | "vacancyTranslation" | "vacancyDetail" | "vacancyDetailTranslation"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      Vacancy: {
        payload: Prisma.$VacancyPayload<ExtArgs>
        fields: Prisma.VacancyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VacancyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VacancyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyPayload>
          }
          findFirst: {
            args: Prisma.VacancyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VacancyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyPayload>
          }
          findMany: {
            args: Prisma.VacancyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyPayload>[]
          }
          create: {
            args: Prisma.VacancyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyPayload>
          }
          createMany: {
            args: Prisma.VacancyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VacancyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyPayload>[]
          }
          delete: {
            args: Prisma.VacancyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyPayload>
          }
          update: {
            args: Prisma.VacancyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyPayload>
          }
          deleteMany: {
            args: Prisma.VacancyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VacancyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VacancyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyPayload>[]
          }
          upsert: {
            args: Prisma.VacancyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyPayload>
          }
          aggregate: {
            args: Prisma.VacancyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVacancy>
          }
          groupBy: {
            args: Prisma.VacancyGroupByArgs<ExtArgs>
            result: $Utils.Optional<VacancyGroupByOutputType>[]
          }
          count: {
            args: Prisma.VacancyCountArgs<ExtArgs>
            result: $Utils.Optional<VacancyCountAggregateOutputType> | number
          }
        }
      }
      VacancyTranslation: {
        payload: Prisma.$VacancyTranslationPayload<ExtArgs>
        fields: Prisma.VacancyTranslationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VacancyTranslationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyTranslationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VacancyTranslationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyTranslationPayload>
          }
          findFirst: {
            args: Prisma.VacancyTranslationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyTranslationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VacancyTranslationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyTranslationPayload>
          }
          findMany: {
            args: Prisma.VacancyTranslationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyTranslationPayload>[]
          }
          create: {
            args: Prisma.VacancyTranslationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyTranslationPayload>
          }
          createMany: {
            args: Prisma.VacancyTranslationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VacancyTranslationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyTranslationPayload>[]
          }
          delete: {
            args: Prisma.VacancyTranslationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyTranslationPayload>
          }
          update: {
            args: Prisma.VacancyTranslationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyTranslationPayload>
          }
          deleteMany: {
            args: Prisma.VacancyTranslationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VacancyTranslationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VacancyTranslationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyTranslationPayload>[]
          }
          upsert: {
            args: Prisma.VacancyTranslationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyTranslationPayload>
          }
          aggregate: {
            args: Prisma.VacancyTranslationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVacancyTranslation>
          }
          groupBy: {
            args: Prisma.VacancyTranslationGroupByArgs<ExtArgs>
            result: $Utils.Optional<VacancyTranslationGroupByOutputType>[]
          }
          count: {
            args: Prisma.VacancyTranslationCountArgs<ExtArgs>
            result: $Utils.Optional<VacancyTranslationCountAggregateOutputType> | number
          }
        }
      }
      VacancyDetail: {
        payload: Prisma.$VacancyDetailPayload<ExtArgs>
        fields: Prisma.VacancyDetailFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VacancyDetailFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VacancyDetailFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailPayload>
          }
          findFirst: {
            args: Prisma.VacancyDetailFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VacancyDetailFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailPayload>
          }
          findMany: {
            args: Prisma.VacancyDetailFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailPayload>[]
          }
          create: {
            args: Prisma.VacancyDetailCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailPayload>
          }
          createMany: {
            args: Prisma.VacancyDetailCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VacancyDetailCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailPayload>[]
          }
          delete: {
            args: Prisma.VacancyDetailDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailPayload>
          }
          update: {
            args: Prisma.VacancyDetailUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailPayload>
          }
          deleteMany: {
            args: Prisma.VacancyDetailDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VacancyDetailUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VacancyDetailUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailPayload>[]
          }
          upsert: {
            args: Prisma.VacancyDetailUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailPayload>
          }
          aggregate: {
            args: Prisma.VacancyDetailAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVacancyDetail>
          }
          groupBy: {
            args: Prisma.VacancyDetailGroupByArgs<ExtArgs>
            result: $Utils.Optional<VacancyDetailGroupByOutputType>[]
          }
          count: {
            args: Prisma.VacancyDetailCountArgs<ExtArgs>
            result: $Utils.Optional<VacancyDetailCountAggregateOutputType> | number
          }
        }
      }
      VacancyDetailTranslation: {
        payload: Prisma.$VacancyDetailTranslationPayload<ExtArgs>
        fields: Prisma.VacancyDetailTranslationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VacancyDetailTranslationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailTranslationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VacancyDetailTranslationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailTranslationPayload>
          }
          findFirst: {
            args: Prisma.VacancyDetailTranslationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailTranslationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VacancyDetailTranslationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailTranslationPayload>
          }
          findMany: {
            args: Prisma.VacancyDetailTranslationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailTranslationPayload>[]
          }
          create: {
            args: Prisma.VacancyDetailTranslationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailTranslationPayload>
          }
          createMany: {
            args: Prisma.VacancyDetailTranslationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VacancyDetailTranslationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailTranslationPayload>[]
          }
          delete: {
            args: Prisma.VacancyDetailTranslationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailTranslationPayload>
          }
          update: {
            args: Prisma.VacancyDetailTranslationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailTranslationPayload>
          }
          deleteMany: {
            args: Prisma.VacancyDetailTranslationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VacancyDetailTranslationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.VacancyDetailTranslationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailTranslationPayload>[]
          }
          upsert: {
            args: Prisma.VacancyDetailTranslationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VacancyDetailTranslationPayload>
          }
          aggregate: {
            args: Prisma.VacancyDetailTranslationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVacancyDetailTranslation>
          }
          groupBy: {
            args: Prisma.VacancyDetailTranslationGroupByArgs<ExtArgs>
            result: $Utils.Optional<VacancyDetailTranslationGroupByOutputType>[]
          }
          count: {
            args: Prisma.VacancyDetailTranslationCountArgs<ExtArgs>
            result: $Utils.Optional<VacancyDetailTranslationCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    vacancy?: VacancyOmit
    vacancyTranslation?: VacancyTranslationOmit
    vacancyDetail?: VacancyDetailOmit
    vacancyDetailTranslation?: VacancyDetailTranslationOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type VacancyCountOutputType
   */

  export type VacancyCountOutputType = {
    translations: number
  }

  export type VacancyCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    translations?: boolean | VacancyCountOutputTypeCountTranslationsArgs
  }

  // Custom InputTypes
  /**
   * VacancyCountOutputType without action
   */
  export type VacancyCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyCountOutputType
     */
    select?: VacancyCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VacancyCountOutputType without action
   */
  export type VacancyCountOutputTypeCountTranslationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VacancyTranslationWhereInput
  }


  /**
   * Count Type VacancyDetailCountOutputType
   */

  export type VacancyDetailCountOutputType = {
    translations: number
  }

  export type VacancyDetailCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    translations?: boolean | VacancyDetailCountOutputTypeCountTranslationsArgs
  }

  // Custom InputTypes
  /**
   * VacancyDetailCountOutputType without action
   */
  export type VacancyDetailCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailCountOutputType
     */
    select?: VacancyDetailCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VacancyDetailCountOutputType without action
   */
  export type VacancyDetailCountOutputTypeCountTranslationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VacancyDetailTranslationWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    username: string | null
    password: string | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    username: string | null
    password: string | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    username: number
    password: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    username?: true
    password?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    username?: true
    password?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    username?: true
    password?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    username: string
    password: string
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    password?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    password?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    username?: boolean
    password?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    username?: boolean
    password?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "username" | "password", ExtArgs["result"]["user"]>

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      username: string
      password: string
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly username: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
  }


  /**
   * Model Vacancy
   */

  export type AggregateVacancy = {
    _count: VacancyCountAggregateOutputType | null
    _avg: VacancyAvgAggregateOutputType | null
    _sum: VacancySumAggregateOutputType | null
    _min: VacancyMinAggregateOutputType | null
    _max: VacancyMaxAggregateOutputType | null
  }

  export type VacancyAvgAggregateOutputType = {
    id: number | null
  }

  export type VacancySumAggregateOutputType = {
    id: number | null
  }

  export type VacancyMinAggregateOutputType = {
    id: number | null
    createdAt: Date | null
  }

  export type VacancyMaxAggregateOutputType = {
    id: number | null
    createdAt: Date | null
  }

  export type VacancyCountAggregateOutputType = {
    id: number
    createdAt: number
    _all: number
  }


  export type VacancyAvgAggregateInputType = {
    id?: true
  }

  export type VacancySumAggregateInputType = {
    id?: true
  }

  export type VacancyMinAggregateInputType = {
    id?: true
    createdAt?: true
  }

  export type VacancyMaxAggregateInputType = {
    id?: true
    createdAt?: true
  }

  export type VacancyCountAggregateInputType = {
    id?: true
    createdAt?: true
    _all?: true
  }

  export type VacancyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vacancy to aggregate.
     */
    where?: VacancyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vacancies to fetch.
     */
    orderBy?: VacancyOrderByWithRelationInput | VacancyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VacancyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vacancies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vacancies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Vacancies
    **/
    _count?: true | VacancyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VacancyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VacancySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VacancyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VacancyMaxAggregateInputType
  }

  export type GetVacancyAggregateType<T extends VacancyAggregateArgs> = {
        [P in keyof T & keyof AggregateVacancy]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVacancy[P]>
      : GetScalarType<T[P], AggregateVacancy[P]>
  }




  export type VacancyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VacancyWhereInput
    orderBy?: VacancyOrderByWithAggregationInput | VacancyOrderByWithAggregationInput[]
    by: VacancyScalarFieldEnum[] | VacancyScalarFieldEnum
    having?: VacancyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VacancyCountAggregateInputType | true
    _avg?: VacancyAvgAggregateInputType
    _sum?: VacancySumAggregateInputType
    _min?: VacancyMinAggregateInputType
    _max?: VacancyMaxAggregateInputType
  }

  export type VacancyGroupByOutputType = {
    id: number
    createdAt: Date
    _count: VacancyCountAggregateOutputType | null
    _avg: VacancyAvgAggregateOutputType | null
    _sum: VacancySumAggregateOutputType | null
    _min: VacancyMinAggregateOutputType | null
    _max: VacancyMaxAggregateOutputType | null
  }

  type GetVacancyGroupByPayload<T extends VacancyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VacancyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VacancyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VacancyGroupByOutputType[P]>
            : GetScalarType<T[P], VacancyGroupByOutputType[P]>
        }
      >
    >


  export type VacancySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    translations?: boolean | Vacancy$translationsArgs<ExtArgs>
    detail?: boolean | Vacancy$detailArgs<ExtArgs>
    _count?: boolean | VacancyCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vacancy"]>

  export type VacancySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["vacancy"]>

  export type VacancySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["vacancy"]>

  export type VacancySelectScalar = {
    id?: boolean
    createdAt?: boolean
  }

  export type VacancyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "createdAt", ExtArgs["result"]["vacancy"]>
  export type VacancyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    translations?: boolean | Vacancy$translationsArgs<ExtArgs>
    detail?: boolean | Vacancy$detailArgs<ExtArgs>
    _count?: boolean | VacancyCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VacancyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type VacancyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $VacancyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Vacancy"
    objects: {
      translations: Prisma.$VacancyTranslationPayload<ExtArgs>[]
      detail: Prisma.$VacancyDetailPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      createdAt: Date
    }, ExtArgs["result"]["vacancy"]>
    composites: {}
  }

  type VacancyGetPayload<S extends boolean | null | undefined | VacancyDefaultArgs> = $Result.GetResult<Prisma.$VacancyPayload, S>

  type VacancyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VacancyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VacancyCountAggregateInputType | true
    }

  export interface VacancyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Vacancy'], meta: { name: 'Vacancy' } }
    /**
     * Find zero or one Vacancy that matches the filter.
     * @param {VacancyFindUniqueArgs} args - Arguments to find a Vacancy
     * @example
     * // Get one Vacancy
     * const vacancy = await prisma.vacancy.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VacancyFindUniqueArgs>(args: SelectSubset<T, VacancyFindUniqueArgs<ExtArgs>>): Prisma__VacancyClient<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Vacancy that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VacancyFindUniqueOrThrowArgs} args - Arguments to find a Vacancy
     * @example
     * // Get one Vacancy
     * const vacancy = await prisma.vacancy.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VacancyFindUniqueOrThrowArgs>(args: SelectSubset<T, VacancyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VacancyClient<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Vacancy that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyFindFirstArgs} args - Arguments to find a Vacancy
     * @example
     * // Get one Vacancy
     * const vacancy = await prisma.vacancy.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VacancyFindFirstArgs>(args?: SelectSubset<T, VacancyFindFirstArgs<ExtArgs>>): Prisma__VacancyClient<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Vacancy that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyFindFirstOrThrowArgs} args - Arguments to find a Vacancy
     * @example
     * // Get one Vacancy
     * const vacancy = await prisma.vacancy.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VacancyFindFirstOrThrowArgs>(args?: SelectSubset<T, VacancyFindFirstOrThrowArgs<ExtArgs>>): Prisma__VacancyClient<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Vacancies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Vacancies
     * const vacancies = await prisma.vacancy.findMany()
     * 
     * // Get first 10 Vacancies
     * const vacancies = await prisma.vacancy.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const vacancyWithIdOnly = await prisma.vacancy.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VacancyFindManyArgs>(args?: SelectSubset<T, VacancyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Vacancy.
     * @param {VacancyCreateArgs} args - Arguments to create a Vacancy.
     * @example
     * // Create one Vacancy
     * const Vacancy = await prisma.vacancy.create({
     *   data: {
     *     // ... data to create a Vacancy
     *   }
     * })
     * 
     */
    create<T extends VacancyCreateArgs>(args: SelectSubset<T, VacancyCreateArgs<ExtArgs>>): Prisma__VacancyClient<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Vacancies.
     * @param {VacancyCreateManyArgs} args - Arguments to create many Vacancies.
     * @example
     * // Create many Vacancies
     * const vacancy = await prisma.vacancy.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VacancyCreateManyArgs>(args?: SelectSubset<T, VacancyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Vacancies and returns the data saved in the database.
     * @param {VacancyCreateManyAndReturnArgs} args - Arguments to create many Vacancies.
     * @example
     * // Create many Vacancies
     * const vacancy = await prisma.vacancy.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Vacancies and only return the `id`
     * const vacancyWithIdOnly = await prisma.vacancy.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VacancyCreateManyAndReturnArgs>(args?: SelectSubset<T, VacancyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Vacancy.
     * @param {VacancyDeleteArgs} args - Arguments to delete one Vacancy.
     * @example
     * // Delete one Vacancy
     * const Vacancy = await prisma.vacancy.delete({
     *   where: {
     *     // ... filter to delete one Vacancy
     *   }
     * })
     * 
     */
    delete<T extends VacancyDeleteArgs>(args: SelectSubset<T, VacancyDeleteArgs<ExtArgs>>): Prisma__VacancyClient<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Vacancy.
     * @param {VacancyUpdateArgs} args - Arguments to update one Vacancy.
     * @example
     * // Update one Vacancy
     * const vacancy = await prisma.vacancy.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VacancyUpdateArgs>(args: SelectSubset<T, VacancyUpdateArgs<ExtArgs>>): Prisma__VacancyClient<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Vacancies.
     * @param {VacancyDeleteManyArgs} args - Arguments to filter Vacancies to delete.
     * @example
     * // Delete a few Vacancies
     * const { count } = await prisma.vacancy.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VacancyDeleteManyArgs>(args?: SelectSubset<T, VacancyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Vacancies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Vacancies
     * const vacancy = await prisma.vacancy.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VacancyUpdateManyArgs>(args: SelectSubset<T, VacancyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Vacancies and returns the data updated in the database.
     * @param {VacancyUpdateManyAndReturnArgs} args - Arguments to update many Vacancies.
     * @example
     * // Update many Vacancies
     * const vacancy = await prisma.vacancy.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Vacancies and only return the `id`
     * const vacancyWithIdOnly = await prisma.vacancy.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VacancyUpdateManyAndReturnArgs>(args: SelectSubset<T, VacancyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Vacancy.
     * @param {VacancyUpsertArgs} args - Arguments to update or create a Vacancy.
     * @example
     * // Update or create a Vacancy
     * const vacancy = await prisma.vacancy.upsert({
     *   create: {
     *     // ... data to create a Vacancy
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Vacancy we want to update
     *   }
     * })
     */
    upsert<T extends VacancyUpsertArgs>(args: SelectSubset<T, VacancyUpsertArgs<ExtArgs>>): Prisma__VacancyClient<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Vacancies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyCountArgs} args - Arguments to filter Vacancies to count.
     * @example
     * // Count the number of Vacancies
     * const count = await prisma.vacancy.count({
     *   where: {
     *     // ... the filter for the Vacancies we want to count
     *   }
     * })
    **/
    count<T extends VacancyCountArgs>(
      args?: Subset<T, VacancyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VacancyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Vacancy.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VacancyAggregateArgs>(args: Subset<T, VacancyAggregateArgs>): Prisma.PrismaPromise<GetVacancyAggregateType<T>>

    /**
     * Group by Vacancy.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VacancyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VacancyGroupByArgs['orderBy'] }
        : { orderBy?: VacancyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VacancyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVacancyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Vacancy model
   */
  readonly fields: VacancyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Vacancy.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VacancyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    translations<T extends Vacancy$translationsArgs<ExtArgs> = {}>(args?: Subset<T, Vacancy$translationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    detail<T extends Vacancy$detailArgs<ExtArgs> = {}>(args?: Subset<T, Vacancy$detailArgs<ExtArgs>>): Prisma__VacancyDetailClient<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Vacancy model
   */
  interface VacancyFieldRefs {
    readonly id: FieldRef<"Vacancy", 'Int'>
    readonly createdAt: FieldRef<"Vacancy", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Vacancy findUnique
   */
  export type VacancyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyInclude<ExtArgs> | null
    /**
     * Filter, which Vacancy to fetch.
     */
    where: VacancyWhereUniqueInput
  }

  /**
   * Vacancy findUniqueOrThrow
   */
  export type VacancyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyInclude<ExtArgs> | null
    /**
     * Filter, which Vacancy to fetch.
     */
    where: VacancyWhereUniqueInput
  }

  /**
   * Vacancy findFirst
   */
  export type VacancyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyInclude<ExtArgs> | null
    /**
     * Filter, which Vacancy to fetch.
     */
    where?: VacancyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vacancies to fetch.
     */
    orderBy?: VacancyOrderByWithRelationInput | VacancyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vacancies.
     */
    cursor?: VacancyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vacancies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vacancies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vacancies.
     */
    distinct?: VacancyScalarFieldEnum | VacancyScalarFieldEnum[]
  }

  /**
   * Vacancy findFirstOrThrow
   */
  export type VacancyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyInclude<ExtArgs> | null
    /**
     * Filter, which Vacancy to fetch.
     */
    where?: VacancyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vacancies to fetch.
     */
    orderBy?: VacancyOrderByWithRelationInput | VacancyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Vacancies.
     */
    cursor?: VacancyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vacancies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vacancies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Vacancies.
     */
    distinct?: VacancyScalarFieldEnum | VacancyScalarFieldEnum[]
  }

  /**
   * Vacancy findMany
   */
  export type VacancyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyInclude<ExtArgs> | null
    /**
     * Filter, which Vacancies to fetch.
     */
    where?: VacancyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Vacancies to fetch.
     */
    orderBy?: VacancyOrderByWithRelationInput | VacancyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Vacancies.
     */
    cursor?: VacancyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Vacancies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Vacancies.
     */
    skip?: number
    distinct?: VacancyScalarFieldEnum | VacancyScalarFieldEnum[]
  }

  /**
   * Vacancy create
   */
  export type VacancyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyInclude<ExtArgs> | null
    /**
     * The data needed to create a Vacancy.
     */
    data?: XOR<VacancyCreateInput, VacancyUncheckedCreateInput>
  }

  /**
   * Vacancy createMany
   */
  export type VacancyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Vacancies.
     */
    data: VacancyCreateManyInput | VacancyCreateManyInput[]
  }

  /**
   * Vacancy createManyAndReturn
   */
  export type VacancyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * The data used to create many Vacancies.
     */
    data: VacancyCreateManyInput | VacancyCreateManyInput[]
  }

  /**
   * Vacancy update
   */
  export type VacancyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyInclude<ExtArgs> | null
    /**
     * The data needed to update a Vacancy.
     */
    data: XOR<VacancyUpdateInput, VacancyUncheckedUpdateInput>
    /**
     * Choose, which Vacancy to update.
     */
    where: VacancyWhereUniqueInput
  }

  /**
   * Vacancy updateMany
   */
  export type VacancyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Vacancies.
     */
    data: XOR<VacancyUpdateManyMutationInput, VacancyUncheckedUpdateManyInput>
    /**
     * Filter which Vacancies to update
     */
    where?: VacancyWhereInput
    /**
     * Limit how many Vacancies to update.
     */
    limit?: number
  }

  /**
   * Vacancy updateManyAndReturn
   */
  export type VacancyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * The data used to update Vacancies.
     */
    data: XOR<VacancyUpdateManyMutationInput, VacancyUncheckedUpdateManyInput>
    /**
     * Filter which Vacancies to update
     */
    where?: VacancyWhereInput
    /**
     * Limit how many Vacancies to update.
     */
    limit?: number
  }

  /**
   * Vacancy upsert
   */
  export type VacancyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyInclude<ExtArgs> | null
    /**
     * The filter to search for the Vacancy to update in case it exists.
     */
    where: VacancyWhereUniqueInput
    /**
     * In case the Vacancy found by the `where` argument doesn't exist, create a new Vacancy with this data.
     */
    create: XOR<VacancyCreateInput, VacancyUncheckedCreateInput>
    /**
     * In case the Vacancy was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VacancyUpdateInput, VacancyUncheckedUpdateInput>
  }

  /**
   * Vacancy delete
   */
  export type VacancyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyInclude<ExtArgs> | null
    /**
     * Filter which Vacancy to delete.
     */
    where: VacancyWhereUniqueInput
  }

  /**
   * Vacancy deleteMany
   */
  export type VacancyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Vacancies to delete
     */
    where?: VacancyWhereInput
    /**
     * Limit how many Vacancies to delete.
     */
    limit?: number
  }

  /**
   * Vacancy.translations
   */
  export type Vacancy$translationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationInclude<ExtArgs> | null
    where?: VacancyTranslationWhereInput
    orderBy?: VacancyTranslationOrderByWithRelationInput | VacancyTranslationOrderByWithRelationInput[]
    cursor?: VacancyTranslationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VacancyTranslationScalarFieldEnum | VacancyTranslationScalarFieldEnum[]
  }

  /**
   * Vacancy.detail
   */
  export type Vacancy$detailArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailInclude<ExtArgs> | null
    where?: VacancyDetailWhereInput
  }

  /**
   * Vacancy without action
   */
  export type VacancyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vacancy
     */
    select?: VacancySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Vacancy
     */
    omit?: VacancyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyInclude<ExtArgs> | null
  }


  /**
   * Model VacancyTranslation
   */

  export type AggregateVacancyTranslation = {
    _count: VacancyTranslationCountAggregateOutputType | null
    _avg: VacancyTranslationAvgAggregateOutputType | null
    _sum: VacancyTranslationSumAggregateOutputType | null
    _min: VacancyTranslationMinAggregateOutputType | null
    _max: VacancyTranslationMaxAggregateOutputType | null
  }

  export type VacancyTranslationAvgAggregateOutputType = {
    id: number | null
    vacancyId: number | null
  }

  export type VacancyTranslationSumAggregateOutputType = {
    id: number | null
    vacancyId: number | null
  }

  export type VacancyTranslationMinAggregateOutputType = {
    id: number | null
    vacancyId: number | null
    locale: string | null
    title: string | null
    jobDescription: string | null
    location: string | null
    createdAt: Date | null
  }

  export type VacancyTranslationMaxAggregateOutputType = {
    id: number | null
    vacancyId: number | null
    locale: string | null
    title: string | null
    jobDescription: string | null
    location: string | null
    createdAt: Date | null
  }

  export type VacancyTranslationCountAggregateOutputType = {
    id: number
    vacancyId: number
    locale: number
    title: number
    jobDescription: number
    location: number
    createdAt: number
    _all: number
  }


  export type VacancyTranslationAvgAggregateInputType = {
    id?: true
    vacancyId?: true
  }

  export type VacancyTranslationSumAggregateInputType = {
    id?: true
    vacancyId?: true
  }

  export type VacancyTranslationMinAggregateInputType = {
    id?: true
    vacancyId?: true
    locale?: true
    title?: true
    jobDescription?: true
    location?: true
    createdAt?: true
  }

  export type VacancyTranslationMaxAggregateInputType = {
    id?: true
    vacancyId?: true
    locale?: true
    title?: true
    jobDescription?: true
    location?: true
    createdAt?: true
  }

  export type VacancyTranslationCountAggregateInputType = {
    id?: true
    vacancyId?: true
    locale?: true
    title?: true
    jobDescription?: true
    location?: true
    createdAt?: true
    _all?: true
  }

  export type VacancyTranslationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VacancyTranslation to aggregate.
     */
    where?: VacancyTranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyTranslations to fetch.
     */
    orderBy?: VacancyTranslationOrderByWithRelationInput | VacancyTranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VacancyTranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyTranslations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyTranslations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VacancyTranslations
    **/
    _count?: true | VacancyTranslationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VacancyTranslationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VacancyTranslationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VacancyTranslationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VacancyTranslationMaxAggregateInputType
  }

  export type GetVacancyTranslationAggregateType<T extends VacancyTranslationAggregateArgs> = {
        [P in keyof T & keyof AggregateVacancyTranslation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVacancyTranslation[P]>
      : GetScalarType<T[P], AggregateVacancyTranslation[P]>
  }




  export type VacancyTranslationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VacancyTranslationWhereInput
    orderBy?: VacancyTranslationOrderByWithAggregationInput | VacancyTranslationOrderByWithAggregationInput[]
    by: VacancyTranslationScalarFieldEnum[] | VacancyTranslationScalarFieldEnum
    having?: VacancyTranslationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VacancyTranslationCountAggregateInputType | true
    _avg?: VacancyTranslationAvgAggregateInputType
    _sum?: VacancyTranslationSumAggregateInputType
    _min?: VacancyTranslationMinAggregateInputType
    _max?: VacancyTranslationMaxAggregateInputType
  }

  export type VacancyTranslationGroupByOutputType = {
    id: number
    vacancyId: number
    locale: string
    title: string
    jobDescription: string
    location: string
    createdAt: Date
    _count: VacancyTranslationCountAggregateOutputType | null
    _avg: VacancyTranslationAvgAggregateOutputType | null
    _sum: VacancyTranslationSumAggregateOutputType | null
    _min: VacancyTranslationMinAggregateOutputType | null
    _max: VacancyTranslationMaxAggregateOutputType | null
  }

  type GetVacancyTranslationGroupByPayload<T extends VacancyTranslationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VacancyTranslationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VacancyTranslationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VacancyTranslationGroupByOutputType[P]>
            : GetScalarType<T[P], VacancyTranslationGroupByOutputType[P]>
        }
      >
    >


  export type VacancyTranslationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vacancyId?: boolean
    locale?: boolean
    title?: boolean
    jobDescription?: boolean
    location?: boolean
    createdAt?: boolean
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vacancyTranslation"]>

  export type VacancyTranslationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vacancyId?: boolean
    locale?: boolean
    title?: boolean
    jobDescription?: boolean
    location?: boolean
    createdAt?: boolean
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vacancyTranslation"]>

  export type VacancyTranslationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vacancyId?: boolean
    locale?: boolean
    title?: boolean
    jobDescription?: boolean
    location?: boolean
    createdAt?: boolean
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vacancyTranslation"]>

  export type VacancyTranslationSelectScalar = {
    id?: boolean
    vacancyId?: boolean
    locale?: boolean
    title?: boolean
    jobDescription?: boolean
    location?: boolean
    createdAt?: boolean
  }

  export type VacancyTranslationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "vacancyId" | "locale" | "title" | "jobDescription" | "location" | "createdAt", ExtArgs["result"]["vacancyTranslation"]>
  export type VacancyTranslationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
  }
  export type VacancyTranslationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
  }
  export type VacancyTranslationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
  }

  export type $VacancyTranslationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VacancyTranslation"
    objects: {
      vacancy: Prisma.$VacancyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      vacancyId: number
      locale: string
      title: string
      jobDescription: string
      location: string
      createdAt: Date
    }, ExtArgs["result"]["vacancyTranslation"]>
    composites: {}
  }

  type VacancyTranslationGetPayload<S extends boolean | null | undefined | VacancyTranslationDefaultArgs> = $Result.GetResult<Prisma.$VacancyTranslationPayload, S>

  type VacancyTranslationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VacancyTranslationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VacancyTranslationCountAggregateInputType | true
    }

  export interface VacancyTranslationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VacancyTranslation'], meta: { name: 'VacancyTranslation' } }
    /**
     * Find zero or one VacancyTranslation that matches the filter.
     * @param {VacancyTranslationFindUniqueArgs} args - Arguments to find a VacancyTranslation
     * @example
     * // Get one VacancyTranslation
     * const vacancyTranslation = await prisma.vacancyTranslation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VacancyTranslationFindUniqueArgs>(args: SelectSubset<T, VacancyTranslationFindUniqueArgs<ExtArgs>>): Prisma__VacancyTranslationClient<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VacancyTranslation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VacancyTranslationFindUniqueOrThrowArgs} args - Arguments to find a VacancyTranslation
     * @example
     * // Get one VacancyTranslation
     * const vacancyTranslation = await prisma.vacancyTranslation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VacancyTranslationFindUniqueOrThrowArgs>(args: SelectSubset<T, VacancyTranslationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VacancyTranslationClient<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VacancyTranslation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyTranslationFindFirstArgs} args - Arguments to find a VacancyTranslation
     * @example
     * // Get one VacancyTranslation
     * const vacancyTranslation = await prisma.vacancyTranslation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VacancyTranslationFindFirstArgs>(args?: SelectSubset<T, VacancyTranslationFindFirstArgs<ExtArgs>>): Prisma__VacancyTranslationClient<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VacancyTranslation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyTranslationFindFirstOrThrowArgs} args - Arguments to find a VacancyTranslation
     * @example
     * // Get one VacancyTranslation
     * const vacancyTranslation = await prisma.vacancyTranslation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VacancyTranslationFindFirstOrThrowArgs>(args?: SelectSubset<T, VacancyTranslationFindFirstOrThrowArgs<ExtArgs>>): Prisma__VacancyTranslationClient<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VacancyTranslations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyTranslationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VacancyTranslations
     * const vacancyTranslations = await prisma.vacancyTranslation.findMany()
     * 
     * // Get first 10 VacancyTranslations
     * const vacancyTranslations = await prisma.vacancyTranslation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const vacancyTranslationWithIdOnly = await prisma.vacancyTranslation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VacancyTranslationFindManyArgs>(args?: SelectSubset<T, VacancyTranslationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VacancyTranslation.
     * @param {VacancyTranslationCreateArgs} args - Arguments to create a VacancyTranslation.
     * @example
     * // Create one VacancyTranslation
     * const VacancyTranslation = await prisma.vacancyTranslation.create({
     *   data: {
     *     // ... data to create a VacancyTranslation
     *   }
     * })
     * 
     */
    create<T extends VacancyTranslationCreateArgs>(args: SelectSubset<T, VacancyTranslationCreateArgs<ExtArgs>>): Prisma__VacancyTranslationClient<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VacancyTranslations.
     * @param {VacancyTranslationCreateManyArgs} args - Arguments to create many VacancyTranslations.
     * @example
     * // Create many VacancyTranslations
     * const vacancyTranslation = await prisma.vacancyTranslation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VacancyTranslationCreateManyArgs>(args?: SelectSubset<T, VacancyTranslationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VacancyTranslations and returns the data saved in the database.
     * @param {VacancyTranslationCreateManyAndReturnArgs} args - Arguments to create many VacancyTranslations.
     * @example
     * // Create many VacancyTranslations
     * const vacancyTranslation = await prisma.vacancyTranslation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VacancyTranslations and only return the `id`
     * const vacancyTranslationWithIdOnly = await prisma.vacancyTranslation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VacancyTranslationCreateManyAndReturnArgs>(args?: SelectSubset<T, VacancyTranslationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VacancyTranslation.
     * @param {VacancyTranslationDeleteArgs} args - Arguments to delete one VacancyTranslation.
     * @example
     * // Delete one VacancyTranslation
     * const VacancyTranslation = await prisma.vacancyTranslation.delete({
     *   where: {
     *     // ... filter to delete one VacancyTranslation
     *   }
     * })
     * 
     */
    delete<T extends VacancyTranslationDeleteArgs>(args: SelectSubset<T, VacancyTranslationDeleteArgs<ExtArgs>>): Prisma__VacancyTranslationClient<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VacancyTranslation.
     * @param {VacancyTranslationUpdateArgs} args - Arguments to update one VacancyTranslation.
     * @example
     * // Update one VacancyTranslation
     * const vacancyTranslation = await prisma.vacancyTranslation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VacancyTranslationUpdateArgs>(args: SelectSubset<T, VacancyTranslationUpdateArgs<ExtArgs>>): Prisma__VacancyTranslationClient<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VacancyTranslations.
     * @param {VacancyTranslationDeleteManyArgs} args - Arguments to filter VacancyTranslations to delete.
     * @example
     * // Delete a few VacancyTranslations
     * const { count } = await prisma.vacancyTranslation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VacancyTranslationDeleteManyArgs>(args?: SelectSubset<T, VacancyTranslationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VacancyTranslations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyTranslationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VacancyTranslations
     * const vacancyTranslation = await prisma.vacancyTranslation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VacancyTranslationUpdateManyArgs>(args: SelectSubset<T, VacancyTranslationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VacancyTranslations and returns the data updated in the database.
     * @param {VacancyTranslationUpdateManyAndReturnArgs} args - Arguments to update many VacancyTranslations.
     * @example
     * // Update many VacancyTranslations
     * const vacancyTranslation = await prisma.vacancyTranslation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VacancyTranslations and only return the `id`
     * const vacancyTranslationWithIdOnly = await prisma.vacancyTranslation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VacancyTranslationUpdateManyAndReturnArgs>(args: SelectSubset<T, VacancyTranslationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VacancyTranslation.
     * @param {VacancyTranslationUpsertArgs} args - Arguments to update or create a VacancyTranslation.
     * @example
     * // Update or create a VacancyTranslation
     * const vacancyTranslation = await prisma.vacancyTranslation.upsert({
     *   create: {
     *     // ... data to create a VacancyTranslation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VacancyTranslation we want to update
     *   }
     * })
     */
    upsert<T extends VacancyTranslationUpsertArgs>(args: SelectSubset<T, VacancyTranslationUpsertArgs<ExtArgs>>): Prisma__VacancyTranslationClient<$Result.GetResult<Prisma.$VacancyTranslationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VacancyTranslations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyTranslationCountArgs} args - Arguments to filter VacancyTranslations to count.
     * @example
     * // Count the number of VacancyTranslations
     * const count = await prisma.vacancyTranslation.count({
     *   where: {
     *     // ... the filter for the VacancyTranslations we want to count
     *   }
     * })
    **/
    count<T extends VacancyTranslationCountArgs>(
      args?: Subset<T, VacancyTranslationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VacancyTranslationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VacancyTranslation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyTranslationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VacancyTranslationAggregateArgs>(args: Subset<T, VacancyTranslationAggregateArgs>): Prisma.PrismaPromise<GetVacancyTranslationAggregateType<T>>

    /**
     * Group by VacancyTranslation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyTranslationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VacancyTranslationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VacancyTranslationGroupByArgs['orderBy'] }
        : { orderBy?: VacancyTranslationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VacancyTranslationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVacancyTranslationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VacancyTranslation model
   */
  readonly fields: VacancyTranslationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VacancyTranslation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VacancyTranslationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vacancy<T extends VacancyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VacancyDefaultArgs<ExtArgs>>): Prisma__VacancyClient<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VacancyTranslation model
   */
  interface VacancyTranslationFieldRefs {
    readonly id: FieldRef<"VacancyTranslation", 'Int'>
    readonly vacancyId: FieldRef<"VacancyTranslation", 'Int'>
    readonly locale: FieldRef<"VacancyTranslation", 'String'>
    readonly title: FieldRef<"VacancyTranslation", 'String'>
    readonly jobDescription: FieldRef<"VacancyTranslation", 'String'>
    readonly location: FieldRef<"VacancyTranslation", 'String'>
    readonly createdAt: FieldRef<"VacancyTranslation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VacancyTranslation findUnique
   */
  export type VacancyTranslationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationInclude<ExtArgs> | null
    /**
     * Filter, which VacancyTranslation to fetch.
     */
    where: VacancyTranslationWhereUniqueInput
  }

  /**
   * VacancyTranslation findUniqueOrThrow
   */
  export type VacancyTranslationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationInclude<ExtArgs> | null
    /**
     * Filter, which VacancyTranslation to fetch.
     */
    where: VacancyTranslationWhereUniqueInput
  }

  /**
   * VacancyTranslation findFirst
   */
  export type VacancyTranslationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationInclude<ExtArgs> | null
    /**
     * Filter, which VacancyTranslation to fetch.
     */
    where?: VacancyTranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyTranslations to fetch.
     */
    orderBy?: VacancyTranslationOrderByWithRelationInput | VacancyTranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VacancyTranslations.
     */
    cursor?: VacancyTranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyTranslations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyTranslations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VacancyTranslations.
     */
    distinct?: VacancyTranslationScalarFieldEnum | VacancyTranslationScalarFieldEnum[]
  }

  /**
   * VacancyTranslation findFirstOrThrow
   */
  export type VacancyTranslationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationInclude<ExtArgs> | null
    /**
     * Filter, which VacancyTranslation to fetch.
     */
    where?: VacancyTranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyTranslations to fetch.
     */
    orderBy?: VacancyTranslationOrderByWithRelationInput | VacancyTranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VacancyTranslations.
     */
    cursor?: VacancyTranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyTranslations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyTranslations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VacancyTranslations.
     */
    distinct?: VacancyTranslationScalarFieldEnum | VacancyTranslationScalarFieldEnum[]
  }

  /**
   * VacancyTranslation findMany
   */
  export type VacancyTranslationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationInclude<ExtArgs> | null
    /**
     * Filter, which VacancyTranslations to fetch.
     */
    where?: VacancyTranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyTranslations to fetch.
     */
    orderBy?: VacancyTranslationOrderByWithRelationInput | VacancyTranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VacancyTranslations.
     */
    cursor?: VacancyTranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyTranslations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyTranslations.
     */
    skip?: number
    distinct?: VacancyTranslationScalarFieldEnum | VacancyTranslationScalarFieldEnum[]
  }

  /**
   * VacancyTranslation create
   */
  export type VacancyTranslationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationInclude<ExtArgs> | null
    /**
     * The data needed to create a VacancyTranslation.
     */
    data: XOR<VacancyTranslationCreateInput, VacancyTranslationUncheckedCreateInput>
  }

  /**
   * VacancyTranslation createMany
   */
  export type VacancyTranslationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VacancyTranslations.
     */
    data: VacancyTranslationCreateManyInput | VacancyTranslationCreateManyInput[]
  }

  /**
   * VacancyTranslation createManyAndReturn
   */
  export type VacancyTranslationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * The data used to create many VacancyTranslations.
     */
    data: VacancyTranslationCreateManyInput | VacancyTranslationCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VacancyTranslation update
   */
  export type VacancyTranslationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationInclude<ExtArgs> | null
    /**
     * The data needed to update a VacancyTranslation.
     */
    data: XOR<VacancyTranslationUpdateInput, VacancyTranslationUncheckedUpdateInput>
    /**
     * Choose, which VacancyTranslation to update.
     */
    where: VacancyTranslationWhereUniqueInput
  }

  /**
   * VacancyTranslation updateMany
   */
  export type VacancyTranslationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VacancyTranslations.
     */
    data: XOR<VacancyTranslationUpdateManyMutationInput, VacancyTranslationUncheckedUpdateManyInput>
    /**
     * Filter which VacancyTranslations to update
     */
    where?: VacancyTranslationWhereInput
    /**
     * Limit how many VacancyTranslations to update.
     */
    limit?: number
  }

  /**
   * VacancyTranslation updateManyAndReturn
   */
  export type VacancyTranslationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * The data used to update VacancyTranslations.
     */
    data: XOR<VacancyTranslationUpdateManyMutationInput, VacancyTranslationUncheckedUpdateManyInput>
    /**
     * Filter which VacancyTranslations to update
     */
    where?: VacancyTranslationWhereInput
    /**
     * Limit how many VacancyTranslations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * VacancyTranslation upsert
   */
  export type VacancyTranslationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationInclude<ExtArgs> | null
    /**
     * The filter to search for the VacancyTranslation to update in case it exists.
     */
    where: VacancyTranslationWhereUniqueInput
    /**
     * In case the VacancyTranslation found by the `where` argument doesn't exist, create a new VacancyTranslation with this data.
     */
    create: XOR<VacancyTranslationCreateInput, VacancyTranslationUncheckedCreateInput>
    /**
     * In case the VacancyTranslation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VacancyTranslationUpdateInput, VacancyTranslationUncheckedUpdateInput>
  }

  /**
   * VacancyTranslation delete
   */
  export type VacancyTranslationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationInclude<ExtArgs> | null
    /**
     * Filter which VacancyTranslation to delete.
     */
    where: VacancyTranslationWhereUniqueInput
  }

  /**
   * VacancyTranslation deleteMany
   */
  export type VacancyTranslationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VacancyTranslations to delete
     */
    where?: VacancyTranslationWhereInput
    /**
     * Limit how many VacancyTranslations to delete.
     */
    limit?: number
  }

  /**
   * VacancyTranslation without action
   */
  export type VacancyTranslationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyTranslation
     */
    select?: VacancyTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyTranslation
     */
    omit?: VacancyTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyTranslationInclude<ExtArgs> | null
  }


  /**
   * Model VacancyDetail
   */

  export type AggregateVacancyDetail = {
    _count: VacancyDetailCountAggregateOutputType | null
    _avg: VacancyDetailAvgAggregateOutputType | null
    _sum: VacancyDetailSumAggregateOutputType | null
    _min: VacancyDetailMinAggregateOutputType | null
    _max: VacancyDetailMaxAggregateOutputType | null
  }

  export type VacancyDetailAvgAggregateOutputType = {
    id: number | null
    vacancyId: number | null
  }

  export type VacancyDetailSumAggregateOutputType = {
    id: number | null
    vacancyId: number | null
  }

  export type VacancyDetailMinAggregateOutputType = {
    id: number | null
    employmentType: $Enums.EmploymentType | null
    jobType: $Enums.JobType | null
    vacancyId: number | null
  }

  export type VacancyDetailMaxAggregateOutputType = {
    id: number | null
    employmentType: $Enums.EmploymentType | null
    jobType: $Enums.JobType | null
    vacancyId: number | null
  }

  export type VacancyDetailCountAggregateOutputType = {
    id: number
    employmentType: number
    jobType: number
    vacancyId: number
    _all: number
  }


  export type VacancyDetailAvgAggregateInputType = {
    id?: true
    vacancyId?: true
  }

  export type VacancyDetailSumAggregateInputType = {
    id?: true
    vacancyId?: true
  }

  export type VacancyDetailMinAggregateInputType = {
    id?: true
    employmentType?: true
    jobType?: true
    vacancyId?: true
  }

  export type VacancyDetailMaxAggregateInputType = {
    id?: true
    employmentType?: true
    jobType?: true
    vacancyId?: true
  }

  export type VacancyDetailCountAggregateInputType = {
    id?: true
    employmentType?: true
    jobType?: true
    vacancyId?: true
    _all?: true
  }

  export type VacancyDetailAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VacancyDetail to aggregate.
     */
    where?: VacancyDetailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyDetails to fetch.
     */
    orderBy?: VacancyDetailOrderByWithRelationInput | VacancyDetailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VacancyDetailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyDetails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyDetails.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VacancyDetails
    **/
    _count?: true | VacancyDetailCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VacancyDetailAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VacancyDetailSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VacancyDetailMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VacancyDetailMaxAggregateInputType
  }

  export type GetVacancyDetailAggregateType<T extends VacancyDetailAggregateArgs> = {
        [P in keyof T & keyof AggregateVacancyDetail]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVacancyDetail[P]>
      : GetScalarType<T[P], AggregateVacancyDetail[P]>
  }




  export type VacancyDetailGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VacancyDetailWhereInput
    orderBy?: VacancyDetailOrderByWithAggregationInput | VacancyDetailOrderByWithAggregationInput[]
    by: VacancyDetailScalarFieldEnum[] | VacancyDetailScalarFieldEnum
    having?: VacancyDetailScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VacancyDetailCountAggregateInputType | true
    _avg?: VacancyDetailAvgAggregateInputType
    _sum?: VacancyDetailSumAggregateInputType
    _min?: VacancyDetailMinAggregateInputType
    _max?: VacancyDetailMaxAggregateInputType
  }

  export type VacancyDetailGroupByOutputType = {
    id: number
    employmentType: $Enums.EmploymentType
    jobType: $Enums.JobType
    vacancyId: number
    _count: VacancyDetailCountAggregateOutputType | null
    _avg: VacancyDetailAvgAggregateOutputType | null
    _sum: VacancyDetailSumAggregateOutputType | null
    _min: VacancyDetailMinAggregateOutputType | null
    _max: VacancyDetailMaxAggregateOutputType | null
  }

  type GetVacancyDetailGroupByPayload<T extends VacancyDetailGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VacancyDetailGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VacancyDetailGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VacancyDetailGroupByOutputType[P]>
            : GetScalarType<T[P], VacancyDetailGroupByOutputType[P]>
        }
      >
    >


  export type VacancyDetailSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    employmentType?: boolean
    jobType?: boolean
    vacancyId?: boolean
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
    translations?: boolean | VacancyDetail$translationsArgs<ExtArgs>
    _count?: boolean | VacancyDetailCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vacancyDetail"]>

  export type VacancyDetailSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    employmentType?: boolean
    jobType?: boolean
    vacancyId?: boolean
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vacancyDetail"]>

  export type VacancyDetailSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    employmentType?: boolean
    jobType?: boolean
    vacancyId?: boolean
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vacancyDetail"]>

  export type VacancyDetailSelectScalar = {
    id?: boolean
    employmentType?: boolean
    jobType?: boolean
    vacancyId?: boolean
  }

  export type VacancyDetailOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "employmentType" | "jobType" | "vacancyId", ExtArgs["result"]["vacancyDetail"]>
  export type VacancyDetailInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
    translations?: boolean | VacancyDetail$translationsArgs<ExtArgs>
    _count?: boolean | VacancyDetailCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VacancyDetailIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
  }
  export type VacancyDetailIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vacancy?: boolean | VacancyDefaultArgs<ExtArgs>
  }

  export type $VacancyDetailPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VacancyDetail"
    objects: {
      vacancy: Prisma.$VacancyPayload<ExtArgs>
      translations: Prisma.$VacancyDetailTranslationPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      employmentType: $Enums.EmploymentType
      jobType: $Enums.JobType
      vacancyId: number
    }, ExtArgs["result"]["vacancyDetail"]>
    composites: {}
  }

  type VacancyDetailGetPayload<S extends boolean | null | undefined | VacancyDetailDefaultArgs> = $Result.GetResult<Prisma.$VacancyDetailPayload, S>

  type VacancyDetailCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VacancyDetailFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VacancyDetailCountAggregateInputType | true
    }

  export interface VacancyDetailDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VacancyDetail'], meta: { name: 'VacancyDetail' } }
    /**
     * Find zero or one VacancyDetail that matches the filter.
     * @param {VacancyDetailFindUniqueArgs} args - Arguments to find a VacancyDetail
     * @example
     * // Get one VacancyDetail
     * const vacancyDetail = await prisma.vacancyDetail.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VacancyDetailFindUniqueArgs>(args: SelectSubset<T, VacancyDetailFindUniqueArgs<ExtArgs>>): Prisma__VacancyDetailClient<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VacancyDetail that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VacancyDetailFindUniqueOrThrowArgs} args - Arguments to find a VacancyDetail
     * @example
     * // Get one VacancyDetail
     * const vacancyDetail = await prisma.vacancyDetail.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VacancyDetailFindUniqueOrThrowArgs>(args: SelectSubset<T, VacancyDetailFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VacancyDetailClient<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VacancyDetail that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailFindFirstArgs} args - Arguments to find a VacancyDetail
     * @example
     * // Get one VacancyDetail
     * const vacancyDetail = await prisma.vacancyDetail.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VacancyDetailFindFirstArgs>(args?: SelectSubset<T, VacancyDetailFindFirstArgs<ExtArgs>>): Prisma__VacancyDetailClient<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VacancyDetail that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailFindFirstOrThrowArgs} args - Arguments to find a VacancyDetail
     * @example
     * // Get one VacancyDetail
     * const vacancyDetail = await prisma.vacancyDetail.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VacancyDetailFindFirstOrThrowArgs>(args?: SelectSubset<T, VacancyDetailFindFirstOrThrowArgs<ExtArgs>>): Prisma__VacancyDetailClient<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VacancyDetails that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VacancyDetails
     * const vacancyDetails = await prisma.vacancyDetail.findMany()
     * 
     * // Get first 10 VacancyDetails
     * const vacancyDetails = await prisma.vacancyDetail.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const vacancyDetailWithIdOnly = await prisma.vacancyDetail.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VacancyDetailFindManyArgs>(args?: SelectSubset<T, VacancyDetailFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VacancyDetail.
     * @param {VacancyDetailCreateArgs} args - Arguments to create a VacancyDetail.
     * @example
     * // Create one VacancyDetail
     * const VacancyDetail = await prisma.vacancyDetail.create({
     *   data: {
     *     // ... data to create a VacancyDetail
     *   }
     * })
     * 
     */
    create<T extends VacancyDetailCreateArgs>(args: SelectSubset<T, VacancyDetailCreateArgs<ExtArgs>>): Prisma__VacancyDetailClient<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VacancyDetails.
     * @param {VacancyDetailCreateManyArgs} args - Arguments to create many VacancyDetails.
     * @example
     * // Create many VacancyDetails
     * const vacancyDetail = await prisma.vacancyDetail.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VacancyDetailCreateManyArgs>(args?: SelectSubset<T, VacancyDetailCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VacancyDetails and returns the data saved in the database.
     * @param {VacancyDetailCreateManyAndReturnArgs} args - Arguments to create many VacancyDetails.
     * @example
     * // Create many VacancyDetails
     * const vacancyDetail = await prisma.vacancyDetail.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VacancyDetails and only return the `id`
     * const vacancyDetailWithIdOnly = await prisma.vacancyDetail.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VacancyDetailCreateManyAndReturnArgs>(args?: SelectSubset<T, VacancyDetailCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VacancyDetail.
     * @param {VacancyDetailDeleteArgs} args - Arguments to delete one VacancyDetail.
     * @example
     * // Delete one VacancyDetail
     * const VacancyDetail = await prisma.vacancyDetail.delete({
     *   where: {
     *     // ... filter to delete one VacancyDetail
     *   }
     * })
     * 
     */
    delete<T extends VacancyDetailDeleteArgs>(args: SelectSubset<T, VacancyDetailDeleteArgs<ExtArgs>>): Prisma__VacancyDetailClient<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VacancyDetail.
     * @param {VacancyDetailUpdateArgs} args - Arguments to update one VacancyDetail.
     * @example
     * // Update one VacancyDetail
     * const vacancyDetail = await prisma.vacancyDetail.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VacancyDetailUpdateArgs>(args: SelectSubset<T, VacancyDetailUpdateArgs<ExtArgs>>): Prisma__VacancyDetailClient<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VacancyDetails.
     * @param {VacancyDetailDeleteManyArgs} args - Arguments to filter VacancyDetails to delete.
     * @example
     * // Delete a few VacancyDetails
     * const { count } = await prisma.vacancyDetail.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VacancyDetailDeleteManyArgs>(args?: SelectSubset<T, VacancyDetailDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VacancyDetails.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VacancyDetails
     * const vacancyDetail = await prisma.vacancyDetail.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VacancyDetailUpdateManyArgs>(args: SelectSubset<T, VacancyDetailUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VacancyDetails and returns the data updated in the database.
     * @param {VacancyDetailUpdateManyAndReturnArgs} args - Arguments to update many VacancyDetails.
     * @example
     * // Update many VacancyDetails
     * const vacancyDetail = await prisma.vacancyDetail.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VacancyDetails and only return the `id`
     * const vacancyDetailWithIdOnly = await prisma.vacancyDetail.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VacancyDetailUpdateManyAndReturnArgs>(args: SelectSubset<T, VacancyDetailUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VacancyDetail.
     * @param {VacancyDetailUpsertArgs} args - Arguments to update or create a VacancyDetail.
     * @example
     * // Update or create a VacancyDetail
     * const vacancyDetail = await prisma.vacancyDetail.upsert({
     *   create: {
     *     // ... data to create a VacancyDetail
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VacancyDetail we want to update
     *   }
     * })
     */
    upsert<T extends VacancyDetailUpsertArgs>(args: SelectSubset<T, VacancyDetailUpsertArgs<ExtArgs>>): Prisma__VacancyDetailClient<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VacancyDetails.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailCountArgs} args - Arguments to filter VacancyDetails to count.
     * @example
     * // Count the number of VacancyDetails
     * const count = await prisma.vacancyDetail.count({
     *   where: {
     *     // ... the filter for the VacancyDetails we want to count
     *   }
     * })
    **/
    count<T extends VacancyDetailCountArgs>(
      args?: Subset<T, VacancyDetailCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VacancyDetailCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VacancyDetail.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VacancyDetailAggregateArgs>(args: Subset<T, VacancyDetailAggregateArgs>): Prisma.PrismaPromise<GetVacancyDetailAggregateType<T>>

    /**
     * Group by VacancyDetail.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VacancyDetailGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VacancyDetailGroupByArgs['orderBy'] }
        : { orderBy?: VacancyDetailGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VacancyDetailGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVacancyDetailGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VacancyDetail model
   */
  readonly fields: VacancyDetailFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VacancyDetail.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VacancyDetailClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vacancy<T extends VacancyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VacancyDefaultArgs<ExtArgs>>): Prisma__VacancyClient<$Result.GetResult<Prisma.$VacancyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    translations<T extends VacancyDetail$translationsArgs<ExtArgs> = {}>(args?: Subset<T, VacancyDetail$translationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VacancyDetail model
   */
  interface VacancyDetailFieldRefs {
    readonly id: FieldRef<"VacancyDetail", 'Int'>
    readonly employmentType: FieldRef<"VacancyDetail", 'EmploymentType'>
    readonly jobType: FieldRef<"VacancyDetail", 'JobType'>
    readonly vacancyId: FieldRef<"VacancyDetail", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * VacancyDetail findUnique
   */
  export type VacancyDetailFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailInclude<ExtArgs> | null
    /**
     * Filter, which VacancyDetail to fetch.
     */
    where: VacancyDetailWhereUniqueInput
  }

  /**
   * VacancyDetail findUniqueOrThrow
   */
  export type VacancyDetailFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailInclude<ExtArgs> | null
    /**
     * Filter, which VacancyDetail to fetch.
     */
    where: VacancyDetailWhereUniqueInput
  }

  /**
   * VacancyDetail findFirst
   */
  export type VacancyDetailFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailInclude<ExtArgs> | null
    /**
     * Filter, which VacancyDetail to fetch.
     */
    where?: VacancyDetailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyDetails to fetch.
     */
    orderBy?: VacancyDetailOrderByWithRelationInput | VacancyDetailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VacancyDetails.
     */
    cursor?: VacancyDetailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyDetails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyDetails.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VacancyDetails.
     */
    distinct?: VacancyDetailScalarFieldEnum | VacancyDetailScalarFieldEnum[]
  }

  /**
   * VacancyDetail findFirstOrThrow
   */
  export type VacancyDetailFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailInclude<ExtArgs> | null
    /**
     * Filter, which VacancyDetail to fetch.
     */
    where?: VacancyDetailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyDetails to fetch.
     */
    orderBy?: VacancyDetailOrderByWithRelationInput | VacancyDetailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VacancyDetails.
     */
    cursor?: VacancyDetailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyDetails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyDetails.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VacancyDetails.
     */
    distinct?: VacancyDetailScalarFieldEnum | VacancyDetailScalarFieldEnum[]
  }

  /**
   * VacancyDetail findMany
   */
  export type VacancyDetailFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailInclude<ExtArgs> | null
    /**
     * Filter, which VacancyDetails to fetch.
     */
    where?: VacancyDetailWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyDetails to fetch.
     */
    orderBy?: VacancyDetailOrderByWithRelationInput | VacancyDetailOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VacancyDetails.
     */
    cursor?: VacancyDetailWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyDetails from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyDetails.
     */
    skip?: number
    distinct?: VacancyDetailScalarFieldEnum | VacancyDetailScalarFieldEnum[]
  }

  /**
   * VacancyDetail create
   */
  export type VacancyDetailCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailInclude<ExtArgs> | null
    /**
     * The data needed to create a VacancyDetail.
     */
    data: XOR<VacancyDetailCreateInput, VacancyDetailUncheckedCreateInput>
  }

  /**
   * VacancyDetail createMany
   */
  export type VacancyDetailCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VacancyDetails.
     */
    data: VacancyDetailCreateManyInput | VacancyDetailCreateManyInput[]
  }

  /**
   * VacancyDetail createManyAndReturn
   */
  export type VacancyDetailCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * The data used to create many VacancyDetails.
     */
    data: VacancyDetailCreateManyInput | VacancyDetailCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VacancyDetail update
   */
  export type VacancyDetailUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailInclude<ExtArgs> | null
    /**
     * The data needed to update a VacancyDetail.
     */
    data: XOR<VacancyDetailUpdateInput, VacancyDetailUncheckedUpdateInput>
    /**
     * Choose, which VacancyDetail to update.
     */
    where: VacancyDetailWhereUniqueInput
  }

  /**
   * VacancyDetail updateMany
   */
  export type VacancyDetailUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VacancyDetails.
     */
    data: XOR<VacancyDetailUpdateManyMutationInput, VacancyDetailUncheckedUpdateManyInput>
    /**
     * Filter which VacancyDetails to update
     */
    where?: VacancyDetailWhereInput
    /**
     * Limit how many VacancyDetails to update.
     */
    limit?: number
  }

  /**
   * VacancyDetail updateManyAndReturn
   */
  export type VacancyDetailUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * The data used to update VacancyDetails.
     */
    data: XOR<VacancyDetailUpdateManyMutationInput, VacancyDetailUncheckedUpdateManyInput>
    /**
     * Filter which VacancyDetails to update
     */
    where?: VacancyDetailWhereInput
    /**
     * Limit how many VacancyDetails to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * VacancyDetail upsert
   */
  export type VacancyDetailUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailInclude<ExtArgs> | null
    /**
     * The filter to search for the VacancyDetail to update in case it exists.
     */
    where: VacancyDetailWhereUniqueInput
    /**
     * In case the VacancyDetail found by the `where` argument doesn't exist, create a new VacancyDetail with this data.
     */
    create: XOR<VacancyDetailCreateInput, VacancyDetailUncheckedCreateInput>
    /**
     * In case the VacancyDetail was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VacancyDetailUpdateInput, VacancyDetailUncheckedUpdateInput>
  }

  /**
   * VacancyDetail delete
   */
  export type VacancyDetailDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailInclude<ExtArgs> | null
    /**
     * Filter which VacancyDetail to delete.
     */
    where: VacancyDetailWhereUniqueInput
  }

  /**
   * VacancyDetail deleteMany
   */
  export type VacancyDetailDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VacancyDetails to delete
     */
    where?: VacancyDetailWhereInput
    /**
     * Limit how many VacancyDetails to delete.
     */
    limit?: number
  }

  /**
   * VacancyDetail.translations
   */
  export type VacancyDetail$translationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationInclude<ExtArgs> | null
    where?: VacancyDetailTranslationWhereInput
    orderBy?: VacancyDetailTranslationOrderByWithRelationInput | VacancyDetailTranslationOrderByWithRelationInput[]
    cursor?: VacancyDetailTranslationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VacancyDetailTranslationScalarFieldEnum | VacancyDetailTranslationScalarFieldEnum[]
  }

  /**
   * VacancyDetail without action
   */
  export type VacancyDetailDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetail
     */
    select?: VacancyDetailSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetail
     */
    omit?: VacancyDetailOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailInclude<ExtArgs> | null
  }


  /**
   * Model VacancyDetailTranslation
   */

  export type AggregateVacancyDetailTranslation = {
    _count: VacancyDetailTranslationCountAggregateOutputType | null
    _avg: VacancyDetailTranslationAvgAggregateOutputType | null
    _sum: VacancyDetailTranslationSumAggregateOutputType | null
    _min: VacancyDetailTranslationMinAggregateOutputType | null
    _max: VacancyDetailTranslationMaxAggregateOutputType | null
  }

  export type VacancyDetailTranslationAvgAggregateOutputType = {
    id: number | null
    vacancyDetailId: number | null
  }

  export type VacancyDetailTranslationSumAggregateOutputType = {
    id: number | null
    vacancyDetailId: number | null
  }

  export type VacancyDetailTranslationMinAggregateOutputType = {
    id: number | null
    vacancyDetailId: number | null
    locale: string | null
    responsibilites: string | null
    requiredSkills: string | null
    createdAt: Date | null
  }

  export type VacancyDetailTranslationMaxAggregateOutputType = {
    id: number | null
    vacancyDetailId: number | null
    locale: string | null
    responsibilites: string | null
    requiredSkills: string | null
    createdAt: Date | null
  }

  export type VacancyDetailTranslationCountAggregateOutputType = {
    id: number
    vacancyDetailId: number
    locale: number
    responsibilites: number
    requiredSkills: number
    createdAt: number
    _all: number
  }


  export type VacancyDetailTranslationAvgAggregateInputType = {
    id?: true
    vacancyDetailId?: true
  }

  export type VacancyDetailTranslationSumAggregateInputType = {
    id?: true
    vacancyDetailId?: true
  }

  export type VacancyDetailTranslationMinAggregateInputType = {
    id?: true
    vacancyDetailId?: true
    locale?: true
    responsibilites?: true
    requiredSkills?: true
    createdAt?: true
  }

  export type VacancyDetailTranslationMaxAggregateInputType = {
    id?: true
    vacancyDetailId?: true
    locale?: true
    responsibilites?: true
    requiredSkills?: true
    createdAt?: true
  }

  export type VacancyDetailTranslationCountAggregateInputType = {
    id?: true
    vacancyDetailId?: true
    locale?: true
    responsibilites?: true
    requiredSkills?: true
    createdAt?: true
    _all?: true
  }

  export type VacancyDetailTranslationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VacancyDetailTranslation to aggregate.
     */
    where?: VacancyDetailTranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyDetailTranslations to fetch.
     */
    orderBy?: VacancyDetailTranslationOrderByWithRelationInput | VacancyDetailTranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VacancyDetailTranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyDetailTranslations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyDetailTranslations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VacancyDetailTranslations
    **/
    _count?: true | VacancyDetailTranslationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VacancyDetailTranslationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VacancyDetailTranslationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VacancyDetailTranslationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VacancyDetailTranslationMaxAggregateInputType
  }

  export type GetVacancyDetailTranslationAggregateType<T extends VacancyDetailTranslationAggregateArgs> = {
        [P in keyof T & keyof AggregateVacancyDetailTranslation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVacancyDetailTranslation[P]>
      : GetScalarType<T[P], AggregateVacancyDetailTranslation[P]>
  }




  export type VacancyDetailTranslationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VacancyDetailTranslationWhereInput
    orderBy?: VacancyDetailTranslationOrderByWithAggregationInput | VacancyDetailTranslationOrderByWithAggregationInput[]
    by: VacancyDetailTranslationScalarFieldEnum[] | VacancyDetailTranslationScalarFieldEnum
    having?: VacancyDetailTranslationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VacancyDetailTranslationCountAggregateInputType | true
    _avg?: VacancyDetailTranslationAvgAggregateInputType
    _sum?: VacancyDetailTranslationSumAggregateInputType
    _min?: VacancyDetailTranslationMinAggregateInputType
    _max?: VacancyDetailTranslationMaxAggregateInputType
  }

  export type VacancyDetailTranslationGroupByOutputType = {
    id: number
    vacancyDetailId: number
    locale: string
    responsibilites: string
    requiredSkills: string
    createdAt: Date
    _count: VacancyDetailTranslationCountAggregateOutputType | null
    _avg: VacancyDetailTranslationAvgAggregateOutputType | null
    _sum: VacancyDetailTranslationSumAggregateOutputType | null
    _min: VacancyDetailTranslationMinAggregateOutputType | null
    _max: VacancyDetailTranslationMaxAggregateOutputType | null
  }

  type GetVacancyDetailTranslationGroupByPayload<T extends VacancyDetailTranslationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VacancyDetailTranslationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VacancyDetailTranslationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VacancyDetailTranslationGroupByOutputType[P]>
            : GetScalarType<T[P], VacancyDetailTranslationGroupByOutputType[P]>
        }
      >
    >


  export type VacancyDetailTranslationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vacancyDetailId?: boolean
    locale?: boolean
    responsibilites?: boolean
    requiredSkills?: boolean
    createdAt?: boolean
    vacancyDetail?: boolean | VacancyDetailDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vacancyDetailTranslation"]>

  export type VacancyDetailTranslationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vacancyDetailId?: boolean
    locale?: boolean
    responsibilites?: boolean
    requiredSkills?: boolean
    createdAt?: boolean
    vacancyDetail?: boolean | VacancyDetailDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vacancyDetailTranslation"]>

  export type VacancyDetailTranslationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    vacancyDetailId?: boolean
    locale?: boolean
    responsibilites?: boolean
    requiredSkills?: boolean
    createdAt?: boolean
    vacancyDetail?: boolean | VacancyDetailDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["vacancyDetailTranslation"]>

  export type VacancyDetailTranslationSelectScalar = {
    id?: boolean
    vacancyDetailId?: boolean
    locale?: boolean
    responsibilites?: boolean
    requiredSkills?: boolean
    createdAt?: boolean
  }

  export type VacancyDetailTranslationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "vacancyDetailId" | "locale" | "responsibilites" | "requiredSkills" | "createdAt", ExtArgs["result"]["vacancyDetailTranslation"]>
  export type VacancyDetailTranslationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vacancyDetail?: boolean | VacancyDetailDefaultArgs<ExtArgs>
  }
  export type VacancyDetailTranslationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vacancyDetail?: boolean | VacancyDetailDefaultArgs<ExtArgs>
  }
  export type VacancyDetailTranslationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    vacancyDetail?: boolean | VacancyDetailDefaultArgs<ExtArgs>
  }

  export type $VacancyDetailTranslationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VacancyDetailTranslation"
    objects: {
      vacancyDetail: Prisma.$VacancyDetailPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      vacancyDetailId: number
      locale: string
      responsibilites: string
      requiredSkills: string
      createdAt: Date
    }, ExtArgs["result"]["vacancyDetailTranslation"]>
    composites: {}
  }

  type VacancyDetailTranslationGetPayload<S extends boolean | null | undefined | VacancyDetailTranslationDefaultArgs> = $Result.GetResult<Prisma.$VacancyDetailTranslationPayload, S>

  type VacancyDetailTranslationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<VacancyDetailTranslationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: VacancyDetailTranslationCountAggregateInputType | true
    }

  export interface VacancyDetailTranslationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VacancyDetailTranslation'], meta: { name: 'VacancyDetailTranslation' } }
    /**
     * Find zero or one VacancyDetailTranslation that matches the filter.
     * @param {VacancyDetailTranslationFindUniqueArgs} args - Arguments to find a VacancyDetailTranslation
     * @example
     * // Get one VacancyDetailTranslation
     * const vacancyDetailTranslation = await prisma.vacancyDetailTranslation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VacancyDetailTranslationFindUniqueArgs>(args: SelectSubset<T, VacancyDetailTranslationFindUniqueArgs<ExtArgs>>): Prisma__VacancyDetailTranslationClient<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one VacancyDetailTranslation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VacancyDetailTranslationFindUniqueOrThrowArgs} args - Arguments to find a VacancyDetailTranslation
     * @example
     * // Get one VacancyDetailTranslation
     * const vacancyDetailTranslation = await prisma.vacancyDetailTranslation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VacancyDetailTranslationFindUniqueOrThrowArgs>(args: SelectSubset<T, VacancyDetailTranslationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VacancyDetailTranslationClient<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VacancyDetailTranslation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailTranslationFindFirstArgs} args - Arguments to find a VacancyDetailTranslation
     * @example
     * // Get one VacancyDetailTranslation
     * const vacancyDetailTranslation = await prisma.vacancyDetailTranslation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VacancyDetailTranslationFindFirstArgs>(args?: SelectSubset<T, VacancyDetailTranslationFindFirstArgs<ExtArgs>>): Prisma__VacancyDetailTranslationClient<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first VacancyDetailTranslation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailTranslationFindFirstOrThrowArgs} args - Arguments to find a VacancyDetailTranslation
     * @example
     * // Get one VacancyDetailTranslation
     * const vacancyDetailTranslation = await prisma.vacancyDetailTranslation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VacancyDetailTranslationFindFirstOrThrowArgs>(args?: SelectSubset<T, VacancyDetailTranslationFindFirstOrThrowArgs<ExtArgs>>): Prisma__VacancyDetailTranslationClient<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more VacancyDetailTranslations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailTranslationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VacancyDetailTranslations
     * const vacancyDetailTranslations = await prisma.vacancyDetailTranslation.findMany()
     * 
     * // Get first 10 VacancyDetailTranslations
     * const vacancyDetailTranslations = await prisma.vacancyDetailTranslation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const vacancyDetailTranslationWithIdOnly = await prisma.vacancyDetailTranslation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VacancyDetailTranslationFindManyArgs>(args?: SelectSubset<T, VacancyDetailTranslationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a VacancyDetailTranslation.
     * @param {VacancyDetailTranslationCreateArgs} args - Arguments to create a VacancyDetailTranslation.
     * @example
     * // Create one VacancyDetailTranslation
     * const VacancyDetailTranslation = await prisma.vacancyDetailTranslation.create({
     *   data: {
     *     // ... data to create a VacancyDetailTranslation
     *   }
     * })
     * 
     */
    create<T extends VacancyDetailTranslationCreateArgs>(args: SelectSubset<T, VacancyDetailTranslationCreateArgs<ExtArgs>>): Prisma__VacancyDetailTranslationClient<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many VacancyDetailTranslations.
     * @param {VacancyDetailTranslationCreateManyArgs} args - Arguments to create many VacancyDetailTranslations.
     * @example
     * // Create many VacancyDetailTranslations
     * const vacancyDetailTranslation = await prisma.vacancyDetailTranslation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VacancyDetailTranslationCreateManyArgs>(args?: SelectSubset<T, VacancyDetailTranslationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VacancyDetailTranslations and returns the data saved in the database.
     * @param {VacancyDetailTranslationCreateManyAndReturnArgs} args - Arguments to create many VacancyDetailTranslations.
     * @example
     * // Create many VacancyDetailTranslations
     * const vacancyDetailTranslation = await prisma.vacancyDetailTranslation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VacancyDetailTranslations and only return the `id`
     * const vacancyDetailTranslationWithIdOnly = await prisma.vacancyDetailTranslation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VacancyDetailTranslationCreateManyAndReturnArgs>(args?: SelectSubset<T, VacancyDetailTranslationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a VacancyDetailTranslation.
     * @param {VacancyDetailTranslationDeleteArgs} args - Arguments to delete one VacancyDetailTranslation.
     * @example
     * // Delete one VacancyDetailTranslation
     * const VacancyDetailTranslation = await prisma.vacancyDetailTranslation.delete({
     *   where: {
     *     // ... filter to delete one VacancyDetailTranslation
     *   }
     * })
     * 
     */
    delete<T extends VacancyDetailTranslationDeleteArgs>(args: SelectSubset<T, VacancyDetailTranslationDeleteArgs<ExtArgs>>): Prisma__VacancyDetailTranslationClient<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one VacancyDetailTranslation.
     * @param {VacancyDetailTranslationUpdateArgs} args - Arguments to update one VacancyDetailTranslation.
     * @example
     * // Update one VacancyDetailTranslation
     * const vacancyDetailTranslation = await prisma.vacancyDetailTranslation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VacancyDetailTranslationUpdateArgs>(args: SelectSubset<T, VacancyDetailTranslationUpdateArgs<ExtArgs>>): Prisma__VacancyDetailTranslationClient<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more VacancyDetailTranslations.
     * @param {VacancyDetailTranslationDeleteManyArgs} args - Arguments to filter VacancyDetailTranslations to delete.
     * @example
     * // Delete a few VacancyDetailTranslations
     * const { count } = await prisma.vacancyDetailTranslation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VacancyDetailTranslationDeleteManyArgs>(args?: SelectSubset<T, VacancyDetailTranslationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VacancyDetailTranslations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailTranslationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VacancyDetailTranslations
     * const vacancyDetailTranslation = await prisma.vacancyDetailTranslation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VacancyDetailTranslationUpdateManyArgs>(args: SelectSubset<T, VacancyDetailTranslationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VacancyDetailTranslations and returns the data updated in the database.
     * @param {VacancyDetailTranslationUpdateManyAndReturnArgs} args - Arguments to update many VacancyDetailTranslations.
     * @example
     * // Update many VacancyDetailTranslations
     * const vacancyDetailTranslation = await prisma.vacancyDetailTranslation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more VacancyDetailTranslations and only return the `id`
     * const vacancyDetailTranslationWithIdOnly = await prisma.vacancyDetailTranslation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends VacancyDetailTranslationUpdateManyAndReturnArgs>(args: SelectSubset<T, VacancyDetailTranslationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one VacancyDetailTranslation.
     * @param {VacancyDetailTranslationUpsertArgs} args - Arguments to update or create a VacancyDetailTranslation.
     * @example
     * // Update or create a VacancyDetailTranslation
     * const vacancyDetailTranslation = await prisma.vacancyDetailTranslation.upsert({
     *   create: {
     *     // ... data to create a VacancyDetailTranslation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VacancyDetailTranslation we want to update
     *   }
     * })
     */
    upsert<T extends VacancyDetailTranslationUpsertArgs>(args: SelectSubset<T, VacancyDetailTranslationUpsertArgs<ExtArgs>>): Prisma__VacancyDetailTranslationClient<$Result.GetResult<Prisma.$VacancyDetailTranslationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of VacancyDetailTranslations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailTranslationCountArgs} args - Arguments to filter VacancyDetailTranslations to count.
     * @example
     * // Count the number of VacancyDetailTranslations
     * const count = await prisma.vacancyDetailTranslation.count({
     *   where: {
     *     // ... the filter for the VacancyDetailTranslations we want to count
     *   }
     * })
    **/
    count<T extends VacancyDetailTranslationCountArgs>(
      args?: Subset<T, VacancyDetailTranslationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VacancyDetailTranslationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VacancyDetailTranslation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailTranslationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VacancyDetailTranslationAggregateArgs>(args: Subset<T, VacancyDetailTranslationAggregateArgs>): Prisma.PrismaPromise<GetVacancyDetailTranslationAggregateType<T>>

    /**
     * Group by VacancyDetailTranslation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VacancyDetailTranslationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VacancyDetailTranslationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VacancyDetailTranslationGroupByArgs['orderBy'] }
        : { orderBy?: VacancyDetailTranslationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VacancyDetailTranslationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVacancyDetailTranslationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VacancyDetailTranslation model
   */
  readonly fields: VacancyDetailTranslationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VacancyDetailTranslation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VacancyDetailTranslationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    vacancyDetail<T extends VacancyDetailDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VacancyDetailDefaultArgs<ExtArgs>>): Prisma__VacancyDetailClient<$Result.GetResult<Prisma.$VacancyDetailPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VacancyDetailTranslation model
   */
  interface VacancyDetailTranslationFieldRefs {
    readonly id: FieldRef<"VacancyDetailTranslation", 'Int'>
    readonly vacancyDetailId: FieldRef<"VacancyDetailTranslation", 'Int'>
    readonly locale: FieldRef<"VacancyDetailTranslation", 'String'>
    readonly responsibilites: FieldRef<"VacancyDetailTranslation", 'String'>
    readonly requiredSkills: FieldRef<"VacancyDetailTranslation", 'String'>
    readonly createdAt: FieldRef<"VacancyDetailTranslation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VacancyDetailTranslation findUnique
   */
  export type VacancyDetailTranslationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationInclude<ExtArgs> | null
    /**
     * Filter, which VacancyDetailTranslation to fetch.
     */
    where: VacancyDetailTranslationWhereUniqueInput
  }

  /**
   * VacancyDetailTranslation findUniqueOrThrow
   */
  export type VacancyDetailTranslationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationInclude<ExtArgs> | null
    /**
     * Filter, which VacancyDetailTranslation to fetch.
     */
    where: VacancyDetailTranslationWhereUniqueInput
  }

  /**
   * VacancyDetailTranslation findFirst
   */
  export type VacancyDetailTranslationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationInclude<ExtArgs> | null
    /**
     * Filter, which VacancyDetailTranslation to fetch.
     */
    where?: VacancyDetailTranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyDetailTranslations to fetch.
     */
    orderBy?: VacancyDetailTranslationOrderByWithRelationInput | VacancyDetailTranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VacancyDetailTranslations.
     */
    cursor?: VacancyDetailTranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyDetailTranslations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyDetailTranslations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VacancyDetailTranslations.
     */
    distinct?: VacancyDetailTranslationScalarFieldEnum | VacancyDetailTranslationScalarFieldEnum[]
  }

  /**
   * VacancyDetailTranslation findFirstOrThrow
   */
  export type VacancyDetailTranslationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationInclude<ExtArgs> | null
    /**
     * Filter, which VacancyDetailTranslation to fetch.
     */
    where?: VacancyDetailTranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyDetailTranslations to fetch.
     */
    orderBy?: VacancyDetailTranslationOrderByWithRelationInput | VacancyDetailTranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VacancyDetailTranslations.
     */
    cursor?: VacancyDetailTranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyDetailTranslations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyDetailTranslations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VacancyDetailTranslations.
     */
    distinct?: VacancyDetailTranslationScalarFieldEnum | VacancyDetailTranslationScalarFieldEnum[]
  }

  /**
   * VacancyDetailTranslation findMany
   */
  export type VacancyDetailTranslationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationInclude<ExtArgs> | null
    /**
     * Filter, which VacancyDetailTranslations to fetch.
     */
    where?: VacancyDetailTranslationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VacancyDetailTranslations to fetch.
     */
    orderBy?: VacancyDetailTranslationOrderByWithRelationInput | VacancyDetailTranslationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VacancyDetailTranslations.
     */
    cursor?: VacancyDetailTranslationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VacancyDetailTranslations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VacancyDetailTranslations.
     */
    skip?: number
    distinct?: VacancyDetailTranslationScalarFieldEnum | VacancyDetailTranslationScalarFieldEnum[]
  }

  /**
   * VacancyDetailTranslation create
   */
  export type VacancyDetailTranslationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationInclude<ExtArgs> | null
    /**
     * The data needed to create a VacancyDetailTranslation.
     */
    data: XOR<VacancyDetailTranslationCreateInput, VacancyDetailTranslationUncheckedCreateInput>
  }

  /**
   * VacancyDetailTranslation createMany
   */
  export type VacancyDetailTranslationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VacancyDetailTranslations.
     */
    data: VacancyDetailTranslationCreateManyInput | VacancyDetailTranslationCreateManyInput[]
  }

  /**
   * VacancyDetailTranslation createManyAndReturn
   */
  export type VacancyDetailTranslationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * The data used to create many VacancyDetailTranslations.
     */
    data: VacancyDetailTranslationCreateManyInput | VacancyDetailTranslationCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VacancyDetailTranslation update
   */
  export type VacancyDetailTranslationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationInclude<ExtArgs> | null
    /**
     * The data needed to update a VacancyDetailTranslation.
     */
    data: XOR<VacancyDetailTranslationUpdateInput, VacancyDetailTranslationUncheckedUpdateInput>
    /**
     * Choose, which VacancyDetailTranslation to update.
     */
    where: VacancyDetailTranslationWhereUniqueInput
  }

  /**
   * VacancyDetailTranslation updateMany
   */
  export type VacancyDetailTranslationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VacancyDetailTranslations.
     */
    data: XOR<VacancyDetailTranslationUpdateManyMutationInput, VacancyDetailTranslationUncheckedUpdateManyInput>
    /**
     * Filter which VacancyDetailTranslations to update
     */
    where?: VacancyDetailTranslationWhereInput
    /**
     * Limit how many VacancyDetailTranslations to update.
     */
    limit?: number
  }

  /**
   * VacancyDetailTranslation updateManyAndReturn
   */
  export type VacancyDetailTranslationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * The data used to update VacancyDetailTranslations.
     */
    data: XOR<VacancyDetailTranslationUpdateManyMutationInput, VacancyDetailTranslationUncheckedUpdateManyInput>
    /**
     * Filter which VacancyDetailTranslations to update
     */
    where?: VacancyDetailTranslationWhereInput
    /**
     * Limit how many VacancyDetailTranslations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * VacancyDetailTranslation upsert
   */
  export type VacancyDetailTranslationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationInclude<ExtArgs> | null
    /**
     * The filter to search for the VacancyDetailTranslation to update in case it exists.
     */
    where: VacancyDetailTranslationWhereUniqueInput
    /**
     * In case the VacancyDetailTranslation found by the `where` argument doesn't exist, create a new VacancyDetailTranslation with this data.
     */
    create: XOR<VacancyDetailTranslationCreateInput, VacancyDetailTranslationUncheckedCreateInput>
    /**
     * In case the VacancyDetailTranslation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VacancyDetailTranslationUpdateInput, VacancyDetailTranslationUncheckedUpdateInput>
  }

  /**
   * VacancyDetailTranslation delete
   */
  export type VacancyDetailTranslationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationInclude<ExtArgs> | null
    /**
     * Filter which VacancyDetailTranslation to delete.
     */
    where: VacancyDetailTranslationWhereUniqueInput
  }

  /**
   * VacancyDetailTranslation deleteMany
   */
  export type VacancyDetailTranslationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VacancyDetailTranslations to delete
     */
    where?: VacancyDetailTranslationWhereInput
    /**
     * Limit how many VacancyDetailTranslations to delete.
     */
    limit?: number
  }

  /**
   * VacancyDetailTranslation without action
   */
  export type VacancyDetailTranslationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VacancyDetailTranslation
     */
    select?: VacancyDetailTranslationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the VacancyDetailTranslation
     */
    omit?: VacancyDetailTranslationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VacancyDetailTranslationInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    username: 'username',
    password: 'password'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const VacancyScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt'
  };

  export type VacancyScalarFieldEnum = (typeof VacancyScalarFieldEnum)[keyof typeof VacancyScalarFieldEnum]


  export const VacancyTranslationScalarFieldEnum: {
    id: 'id',
    vacancyId: 'vacancyId',
    locale: 'locale',
    title: 'title',
    jobDescription: 'jobDescription',
    location: 'location',
    createdAt: 'createdAt'
  };

  export type VacancyTranslationScalarFieldEnum = (typeof VacancyTranslationScalarFieldEnum)[keyof typeof VacancyTranslationScalarFieldEnum]


  export const VacancyDetailScalarFieldEnum: {
    id: 'id',
    employmentType: 'employmentType',
    jobType: 'jobType',
    vacancyId: 'vacancyId'
  };

  export type VacancyDetailScalarFieldEnum = (typeof VacancyDetailScalarFieldEnum)[keyof typeof VacancyDetailScalarFieldEnum]


  export const VacancyDetailTranslationScalarFieldEnum: {
    id: 'id',
    vacancyDetailId: 'vacancyDetailId',
    locale: 'locale',
    responsibilites: 'responsibilites',
    requiredSkills: 'requiredSkills',
    createdAt: 'createdAt'
  };

  export type VacancyDetailTranslationScalarFieldEnum = (typeof VacancyDetailTranslationScalarFieldEnum)[keyof typeof VacancyDetailTranslationScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'EmploymentType'
   */
  export type EnumEmploymentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmploymentType'>
    


  /**
   * Reference to a field of type 'JobType'
   */
  export type EnumJobTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'JobType'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    username?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    username?: SortOrder
    password?: SortOrder
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    username?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
  }, "id" | "username">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    username?: SortOrder
    password?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    username?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
  }

  export type VacancyWhereInput = {
    AND?: VacancyWhereInput | VacancyWhereInput[]
    OR?: VacancyWhereInput[]
    NOT?: VacancyWhereInput | VacancyWhereInput[]
    id?: IntFilter<"Vacancy"> | number
    createdAt?: DateTimeFilter<"Vacancy"> | Date | string
    translations?: VacancyTranslationListRelationFilter
    detail?: XOR<VacancyDetailNullableScalarRelationFilter, VacancyDetailWhereInput> | null
  }

  export type VacancyOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    translations?: VacancyTranslationOrderByRelationAggregateInput
    detail?: VacancyDetailOrderByWithRelationInput
  }

  export type VacancyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: VacancyWhereInput | VacancyWhereInput[]
    OR?: VacancyWhereInput[]
    NOT?: VacancyWhereInput | VacancyWhereInput[]
    createdAt?: DateTimeFilter<"Vacancy"> | Date | string
    translations?: VacancyTranslationListRelationFilter
    detail?: XOR<VacancyDetailNullableScalarRelationFilter, VacancyDetailWhereInput> | null
  }, "id">

  export type VacancyOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    _count?: VacancyCountOrderByAggregateInput
    _avg?: VacancyAvgOrderByAggregateInput
    _max?: VacancyMaxOrderByAggregateInput
    _min?: VacancyMinOrderByAggregateInput
    _sum?: VacancySumOrderByAggregateInput
  }

  export type VacancyScalarWhereWithAggregatesInput = {
    AND?: VacancyScalarWhereWithAggregatesInput | VacancyScalarWhereWithAggregatesInput[]
    OR?: VacancyScalarWhereWithAggregatesInput[]
    NOT?: VacancyScalarWhereWithAggregatesInput | VacancyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Vacancy"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Vacancy"> | Date | string
  }

  export type VacancyTranslationWhereInput = {
    AND?: VacancyTranslationWhereInput | VacancyTranslationWhereInput[]
    OR?: VacancyTranslationWhereInput[]
    NOT?: VacancyTranslationWhereInput | VacancyTranslationWhereInput[]
    id?: IntFilter<"VacancyTranslation"> | number
    vacancyId?: IntFilter<"VacancyTranslation"> | number
    locale?: StringFilter<"VacancyTranslation"> | string
    title?: StringFilter<"VacancyTranslation"> | string
    jobDescription?: StringFilter<"VacancyTranslation"> | string
    location?: StringFilter<"VacancyTranslation"> | string
    createdAt?: DateTimeFilter<"VacancyTranslation"> | Date | string
    vacancy?: XOR<VacancyScalarRelationFilter, VacancyWhereInput>
  }

  export type VacancyTranslationOrderByWithRelationInput = {
    id?: SortOrder
    vacancyId?: SortOrder
    locale?: SortOrder
    title?: SortOrder
    jobDescription?: SortOrder
    location?: SortOrder
    createdAt?: SortOrder
    vacancy?: VacancyOrderByWithRelationInput
  }

  export type VacancyTranslationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: VacancyTranslationWhereInput | VacancyTranslationWhereInput[]
    OR?: VacancyTranslationWhereInput[]
    NOT?: VacancyTranslationWhereInput | VacancyTranslationWhereInput[]
    vacancyId?: IntFilter<"VacancyTranslation"> | number
    locale?: StringFilter<"VacancyTranslation"> | string
    title?: StringFilter<"VacancyTranslation"> | string
    jobDescription?: StringFilter<"VacancyTranslation"> | string
    location?: StringFilter<"VacancyTranslation"> | string
    createdAt?: DateTimeFilter<"VacancyTranslation"> | Date | string
    vacancy?: XOR<VacancyScalarRelationFilter, VacancyWhereInput>
  }, "id">

  export type VacancyTranslationOrderByWithAggregationInput = {
    id?: SortOrder
    vacancyId?: SortOrder
    locale?: SortOrder
    title?: SortOrder
    jobDescription?: SortOrder
    location?: SortOrder
    createdAt?: SortOrder
    _count?: VacancyTranslationCountOrderByAggregateInput
    _avg?: VacancyTranslationAvgOrderByAggregateInput
    _max?: VacancyTranslationMaxOrderByAggregateInput
    _min?: VacancyTranslationMinOrderByAggregateInput
    _sum?: VacancyTranslationSumOrderByAggregateInput
  }

  export type VacancyTranslationScalarWhereWithAggregatesInput = {
    AND?: VacancyTranslationScalarWhereWithAggregatesInput | VacancyTranslationScalarWhereWithAggregatesInput[]
    OR?: VacancyTranslationScalarWhereWithAggregatesInput[]
    NOT?: VacancyTranslationScalarWhereWithAggregatesInput | VacancyTranslationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"VacancyTranslation"> | number
    vacancyId?: IntWithAggregatesFilter<"VacancyTranslation"> | number
    locale?: StringWithAggregatesFilter<"VacancyTranslation"> | string
    title?: StringWithAggregatesFilter<"VacancyTranslation"> | string
    jobDescription?: StringWithAggregatesFilter<"VacancyTranslation"> | string
    location?: StringWithAggregatesFilter<"VacancyTranslation"> | string
    createdAt?: DateTimeWithAggregatesFilter<"VacancyTranslation"> | Date | string
  }

  export type VacancyDetailWhereInput = {
    AND?: VacancyDetailWhereInput | VacancyDetailWhereInput[]
    OR?: VacancyDetailWhereInput[]
    NOT?: VacancyDetailWhereInput | VacancyDetailWhereInput[]
    id?: IntFilter<"VacancyDetail"> | number
    employmentType?: EnumEmploymentTypeFilter<"VacancyDetail"> | $Enums.EmploymentType
    jobType?: EnumJobTypeFilter<"VacancyDetail"> | $Enums.JobType
    vacancyId?: IntFilter<"VacancyDetail"> | number
    vacancy?: XOR<VacancyScalarRelationFilter, VacancyWhereInput>
    translations?: VacancyDetailTranslationListRelationFilter
  }

  export type VacancyDetailOrderByWithRelationInput = {
    id?: SortOrder
    employmentType?: SortOrder
    jobType?: SortOrder
    vacancyId?: SortOrder
    vacancy?: VacancyOrderByWithRelationInput
    translations?: VacancyDetailTranslationOrderByRelationAggregateInput
  }

  export type VacancyDetailWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    vacancyId?: number
    AND?: VacancyDetailWhereInput | VacancyDetailWhereInput[]
    OR?: VacancyDetailWhereInput[]
    NOT?: VacancyDetailWhereInput | VacancyDetailWhereInput[]
    employmentType?: EnumEmploymentTypeFilter<"VacancyDetail"> | $Enums.EmploymentType
    jobType?: EnumJobTypeFilter<"VacancyDetail"> | $Enums.JobType
    vacancy?: XOR<VacancyScalarRelationFilter, VacancyWhereInput>
    translations?: VacancyDetailTranslationListRelationFilter
  }, "id" | "vacancyId">

  export type VacancyDetailOrderByWithAggregationInput = {
    id?: SortOrder
    employmentType?: SortOrder
    jobType?: SortOrder
    vacancyId?: SortOrder
    _count?: VacancyDetailCountOrderByAggregateInput
    _avg?: VacancyDetailAvgOrderByAggregateInput
    _max?: VacancyDetailMaxOrderByAggregateInput
    _min?: VacancyDetailMinOrderByAggregateInput
    _sum?: VacancyDetailSumOrderByAggregateInput
  }

  export type VacancyDetailScalarWhereWithAggregatesInput = {
    AND?: VacancyDetailScalarWhereWithAggregatesInput | VacancyDetailScalarWhereWithAggregatesInput[]
    OR?: VacancyDetailScalarWhereWithAggregatesInput[]
    NOT?: VacancyDetailScalarWhereWithAggregatesInput | VacancyDetailScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"VacancyDetail"> | number
    employmentType?: EnumEmploymentTypeWithAggregatesFilter<"VacancyDetail"> | $Enums.EmploymentType
    jobType?: EnumJobTypeWithAggregatesFilter<"VacancyDetail"> | $Enums.JobType
    vacancyId?: IntWithAggregatesFilter<"VacancyDetail"> | number
  }

  export type VacancyDetailTranslationWhereInput = {
    AND?: VacancyDetailTranslationWhereInput | VacancyDetailTranslationWhereInput[]
    OR?: VacancyDetailTranslationWhereInput[]
    NOT?: VacancyDetailTranslationWhereInput | VacancyDetailTranslationWhereInput[]
    id?: IntFilter<"VacancyDetailTranslation"> | number
    vacancyDetailId?: IntFilter<"VacancyDetailTranslation"> | number
    locale?: StringFilter<"VacancyDetailTranslation"> | string
    responsibilites?: StringFilter<"VacancyDetailTranslation"> | string
    requiredSkills?: StringFilter<"VacancyDetailTranslation"> | string
    createdAt?: DateTimeFilter<"VacancyDetailTranslation"> | Date | string
    vacancyDetail?: XOR<VacancyDetailScalarRelationFilter, VacancyDetailWhereInput>
  }

  export type VacancyDetailTranslationOrderByWithRelationInput = {
    id?: SortOrder
    vacancyDetailId?: SortOrder
    locale?: SortOrder
    responsibilites?: SortOrder
    requiredSkills?: SortOrder
    createdAt?: SortOrder
    vacancyDetail?: VacancyDetailOrderByWithRelationInput
  }

  export type VacancyDetailTranslationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: VacancyDetailTranslationWhereInput | VacancyDetailTranslationWhereInput[]
    OR?: VacancyDetailTranslationWhereInput[]
    NOT?: VacancyDetailTranslationWhereInput | VacancyDetailTranslationWhereInput[]
    vacancyDetailId?: IntFilter<"VacancyDetailTranslation"> | number
    locale?: StringFilter<"VacancyDetailTranslation"> | string
    responsibilites?: StringFilter<"VacancyDetailTranslation"> | string
    requiredSkills?: StringFilter<"VacancyDetailTranslation"> | string
    createdAt?: DateTimeFilter<"VacancyDetailTranslation"> | Date | string
    vacancyDetail?: XOR<VacancyDetailScalarRelationFilter, VacancyDetailWhereInput>
  }, "id">

  export type VacancyDetailTranslationOrderByWithAggregationInput = {
    id?: SortOrder
    vacancyDetailId?: SortOrder
    locale?: SortOrder
    responsibilites?: SortOrder
    requiredSkills?: SortOrder
    createdAt?: SortOrder
    _count?: VacancyDetailTranslationCountOrderByAggregateInput
    _avg?: VacancyDetailTranslationAvgOrderByAggregateInput
    _max?: VacancyDetailTranslationMaxOrderByAggregateInput
    _min?: VacancyDetailTranslationMinOrderByAggregateInput
    _sum?: VacancyDetailTranslationSumOrderByAggregateInput
  }

  export type VacancyDetailTranslationScalarWhereWithAggregatesInput = {
    AND?: VacancyDetailTranslationScalarWhereWithAggregatesInput | VacancyDetailTranslationScalarWhereWithAggregatesInput[]
    OR?: VacancyDetailTranslationScalarWhereWithAggregatesInput[]
    NOT?: VacancyDetailTranslationScalarWhereWithAggregatesInput | VacancyDetailTranslationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"VacancyDetailTranslation"> | number
    vacancyDetailId?: IntWithAggregatesFilter<"VacancyDetailTranslation"> | number
    locale?: StringWithAggregatesFilter<"VacancyDetailTranslation"> | string
    responsibilites?: StringWithAggregatesFilter<"VacancyDetailTranslation"> | string
    requiredSkills?: StringWithAggregatesFilter<"VacancyDetailTranslation"> | string
    createdAt?: DateTimeWithAggregatesFilter<"VacancyDetailTranslation"> | Date | string
  }

  export type UserCreateInput = {
    username: string
    password: string
  }

  export type UserUncheckedCreateInput = {
    id?: number
    username: string
    password: string
  }

  export type UserUpdateInput = {
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type UserCreateManyInput = {
    id?: number
    username: string
    password: string
  }

  export type UserUpdateManyMutationInput = {
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    username?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
  }

  export type VacancyCreateInput = {
    createdAt?: Date | string
    translations?: VacancyTranslationCreateNestedManyWithoutVacancyInput
    detail?: VacancyDetailCreateNestedOneWithoutVacancyInput
  }

  export type VacancyUncheckedCreateInput = {
    id?: number
    createdAt?: Date | string
    translations?: VacancyTranslationUncheckedCreateNestedManyWithoutVacancyInput
    detail?: VacancyDetailUncheckedCreateNestedOneWithoutVacancyInput
  }

  export type VacancyUpdateInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    translations?: VacancyTranslationUpdateManyWithoutVacancyNestedInput
    detail?: VacancyDetailUpdateOneWithoutVacancyNestedInput
  }

  export type VacancyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    translations?: VacancyTranslationUncheckedUpdateManyWithoutVacancyNestedInput
    detail?: VacancyDetailUncheckedUpdateOneWithoutVacancyNestedInput
  }

  export type VacancyCreateManyInput = {
    id?: number
    createdAt?: Date | string
  }

  export type VacancyUpdateManyMutationInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyTranslationCreateInput = {
    locale: string
    title: string
    jobDescription: string
    location: string
    createdAt?: Date | string
    vacancy: VacancyCreateNestedOneWithoutTranslationsInput
  }

  export type VacancyTranslationUncheckedCreateInput = {
    id?: number
    vacancyId: number
    locale: string
    title: string
    jobDescription: string
    location: string
    createdAt?: Date | string
  }

  export type VacancyTranslationUpdateInput = {
    locale?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobDescription?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vacancy?: VacancyUpdateOneRequiredWithoutTranslationsNestedInput
  }

  export type VacancyTranslationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    vacancyId?: IntFieldUpdateOperationsInput | number
    locale?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobDescription?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyTranslationCreateManyInput = {
    id?: number
    vacancyId: number
    locale: string
    title: string
    jobDescription: string
    location: string
    createdAt?: Date | string
  }

  export type VacancyTranslationUpdateManyMutationInput = {
    locale?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobDescription?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyTranslationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    vacancyId?: IntFieldUpdateOperationsInput | number
    locale?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobDescription?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyDetailCreateInput = {
    employmentType: $Enums.EmploymentType
    jobType: $Enums.JobType
    vacancy: VacancyCreateNestedOneWithoutDetailInput
    translations?: VacancyDetailTranslationCreateNestedManyWithoutVacancyDetailInput
  }

  export type VacancyDetailUncheckedCreateInput = {
    id?: number
    employmentType: $Enums.EmploymentType
    jobType: $Enums.JobType
    vacancyId: number
    translations?: VacancyDetailTranslationUncheckedCreateNestedManyWithoutVacancyDetailInput
  }

  export type VacancyDetailUpdateInput = {
    employmentType?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    vacancy?: VacancyUpdateOneRequiredWithoutDetailNestedInput
    translations?: VacancyDetailTranslationUpdateManyWithoutVacancyDetailNestedInput
  }

  export type VacancyDetailUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    employmentType?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    vacancyId?: IntFieldUpdateOperationsInput | number
    translations?: VacancyDetailTranslationUncheckedUpdateManyWithoutVacancyDetailNestedInput
  }

  export type VacancyDetailCreateManyInput = {
    id?: number
    employmentType: $Enums.EmploymentType
    jobType: $Enums.JobType
    vacancyId: number
  }

  export type VacancyDetailUpdateManyMutationInput = {
    employmentType?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
  }

  export type VacancyDetailUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    employmentType?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    vacancyId?: IntFieldUpdateOperationsInput | number
  }

  export type VacancyDetailTranslationCreateInput = {
    locale: string
    responsibilites: string
    requiredSkills: string
    createdAt?: Date | string
    vacancyDetail: VacancyDetailCreateNestedOneWithoutTranslationsInput
  }

  export type VacancyDetailTranslationUncheckedCreateInput = {
    id?: number
    vacancyDetailId: number
    locale: string
    responsibilites: string
    requiredSkills: string
    createdAt?: Date | string
  }

  export type VacancyDetailTranslationUpdateInput = {
    locale?: StringFieldUpdateOperationsInput | string
    responsibilites?: StringFieldUpdateOperationsInput | string
    requiredSkills?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    vacancyDetail?: VacancyDetailUpdateOneRequiredWithoutTranslationsNestedInput
  }

  export type VacancyDetailTranslationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    vacancyDetailId?: IntFieldUpdateOperationsInput | number
    locale?: StringFieldUpdateOperationsInput | string
    responsibilites?: StringFieldUpdateOperationsInput | string
    requiredSkills?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyDetailTranslationCreateManyInput = {
    id?: number
    vacancyDetailId: number
    locale: string
    responsibilites: string
    requiredSkills: string
    createdAt?: Date | string
  }

  export type VacancyDetailTranslationUpdateManyMutationInput = {
    locale?: StringFieldUpdateOperationsInput | string
    responsibilites?: StringFieldUpdateOperationsInput | string
    requiredSkills?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyDetailTranslationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    vacancyDetailId?: IntFieldUpdateOperationsInput | number
    locale?: StringFieldUpdateOperationsInput | string
    responsibilites?: StringFieldUpdateOperationsInput | string
    requiredSkills?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    password?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    password?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    username?: SortOrder
    password?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type VacancyTranslationListRelationFilter = {
    every?: VacancyTranslationWhereInput
    some?: VacancyTranslationWhereInput
    none?: VacancyTranslationWhereInput
  }

  export type VacancyDetailNullableScalarRelationFilter = {
    is?: VacancyDetailWhereInput | null
    isNot?: VacancyDetailWhereInput | null
  }

  export type VacancyTranslationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VacancyCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
  }

  export type VacancyAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type VacancyMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
  }

  export type VacancyMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
  }

  export type VacancySumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type VacancyScalarRelationFilter = {
    is?: VacancyWhereInput
    isNot?: VacancyWhereInput
  }

  export type VacancyTranslationCountOrderByAggregateInput = {
    id?: SortOrder
    vacancyId?: SortOrder
    locale?: SortOrder
    title?: SortOrder
    jobDescription?: SortOrder
    location?: SortOrder
    createdAt?: SortOrder
  }

  export type VacancyTranslationAvgOrderByAggregateInput = {
    id?: SortOrder
    vacancyId?: SortOrder
  }

  export type VacancyTranslationMaxOrderByAggregateInput = {
    id?: SortOrder
    vacancyId?: SortOrder
    locale?: SortOrder
    title?: SortOrder
    jobDescription?: SortOrder
    location?: SortOrder
    createdAt?: SortOrder
  }

  export type VacancyTranslationMinOrderByAggregateInput = {
    id?: SortOrder
    vacancyId?: SortOrder
    locale?: SortOrder
    title?: SortOrder
    jobDescription?: SortOrder
    location?: SortOrder
    createdAt?: SortOrder
  }

  export type VacancyTranslationSumOrderByAggregateInput = {
    id?: SortOrder
    vacancyId?: SortOrder
  }

  export type EnumEmploymentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | EnumEmploymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.EmploymentType[]
    notIn?: $Enums.EmploymentType[]
    not?: NestedEnumEmploymentTypeFilter<$PrismaModel> | $Enums.EmploymentType
  }

  export type EnumJobTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.JobType | EnumJobTypeFieldRefInput<$PrismaModel>
    in?: $Enums.JobType[]
    notIn?: $Enums.JobType[]
    not?: NestedEnumJobTypeFilter<$PrismaModel> | $Enums.JobType
  }

  export type VacancyDetailTranslationListRelationFilter = {
    every?: VacancyDetailTranslationWhereInput
    some?: VacancyDetailTranslationWhereInput
    none?: VacancyDetailTranslationWhereInput
  }

  export type VacancyDetailTranslationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VacancyDetailCountOrderByAggregateInput = {
    id?: SortOrder
    employmentType?: SortOrder
    jobType?: SortOrder
    vacancyId?: SortOrder
  }

  export type VacancyDetailAvgOrderByAggregateInput = {
    id?: SortOrder
    vacancyId?: SortOrder
  }

  export type VacancyDetailMaxOrderByAggregateInput = {
    id?: SortOrder
    employmentType?: SortOrder
    jobType?: SortOrder
    vacancyId?: SortOrder
  }

  export type VacancyDetailMinOrderByAggregateInput = {
    id?: SortOrder
    employmentType?: SortOrder
    jobType?: SortOrder
    vacancyId?: SortOrder
  }

  export type VacancyDetailSumOrderByAggregateInput = {
    id?: SortOrder
    vacancyId?: SortOrder
  }

  export type EnumEmploymentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | EnumEmploymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.EmploymentType[]
    notIn?: $Enums.EmploymentType[]
    not?: NestedEnumEmploymentTypeWithAggregatesFilter<$PrismaModel> | $Enums.EmploymentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmploymentTypeFilter<$PrismaModel>
    _max?: NestedEnumEmploymentTypeFilter<$PrismaModel>
  }

  export type EnumJobTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JobType | EnumJobTypeFieldRefInput<$PrismaModel>
    in?: $Enums.JobType[]
    notIn?: $Enums.JobType[]
    not?: NestedEnumJobTypeWithAggregatesFilter<$PrismaModel> | $Enums.JobType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJobTypeFilter<$PrismaModel>
    _max?: NestedEnumJobTypeFilter<$PrismaModel>
  }

  export type VacancyDetailScalarRelationFilter = {
    is?: VacancyDetailWhereInput
    isNot?: VacancyDetailWhereInput
  }

  export type VacancyDetailTranslationCountOrderByAggregateInput = {
    id?: SortOrder
    vacancyDetailId?: SortOrder
    locale?: SortOrder
    responsibilites?: SortOrder
    requiredSkills?: SortOrder
    createdAt?: SortOrder
  }

  export type VacancyDetailTranslationAvgOrderByAggregateInput = {
    id?: SortOrder
    vacancyDetailId?: SortOrder
  }

  export type VacancyDetailTranslationMaxOrderByAggregateInput = {
    id?: SortOrder
    vacancyDetailId?: SortOrder
    locale?: SortOrder
    responsibilites?: SortOrder
    requiredSkills?: SortOrder
    createdAt?: SortOrder
  }

  export type VacancyDetailTranslationMinOrderByAggregateInput = {
    id?: SortOrder
    vacancyDetailId?: SortOrder
    locale?: SortOrder
    responsibilites?: SortOrder
    requiredSkills?: SortOrder
    createdAt?: SortOrder
  }

  export type VacancyDetailTranslationSumOrderByAggregateInput = {
    id?: SortOrder
    vacancyDetailId?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type VacancyTranslationCreateNestedManyWithoutVacancyInput = {
    create?: XOR<VacancyTranslationCreateWithoutVacancyInput, VacancyTranslationUncheckedCreateWithoutVacancyInput> | VacancyTranslationCreateWithoutVacancyInput[] | VacancyTranslationUncheckedCreateWithoutVacancyInput[]
    connectOrCreate?: VacancyTranslationCreateOrConnectWithoutVacancyInput | VacancyTranslationCreateOrConnectWithoutVacancyInput[]
    createMany?: VacancyTranslationCreateManyVacancyInputEnvelope
    connect?: VacancyTranslationWhereUniqueInput | VacancyTranslationWhereUniqueInput[]
  }

  export type VacancyDetailCreateNestedOneWithoutVacancyInput = {
    create?: XOR<VacancyDetailCreateWithoutVacancyInput, VacancyDetailUncheckedCreateWithoutVacancyInput>
    connectOrCreate?: VacancyDetailCreateOrConnectWithoutVacancyInput
    connect?: VacancyDetailWhereUniqueInput
  }

  export type VacancyTranslationUncheckedCreateNestedManyWithoutVacancyInput = {
    create?: XOR<VacancyTranslationCreateWithoutVacancyInput, VacancyTranslationUncheckedCreateWithoutVacancyInput> | VacancyTranslationCreateWithoutVacancyInput[] | VacancyTranslationUncheckedCreateWithoutVacancyInput[]
    connectOrCreate?: VacancyTranslationCreateOrConnectWithoutVacancyInput | VacancyTranslationCreateOrConnectWithoutVacancyInput[]
    createMany?: VacancyTranslationCreateManyVacancyInputEnvelope
    connect?: VacancyTranslationWhereUniqueInput | VacancyTranslationWhereUniqueInput[]
  }

  export type VacancyDetailUncheckedCreateNestedOneWithoutVacancyInput = {
    create?: XOR<VacancyDetailCreateWithoutVacancyInput, VacancyDetailUncheckedCreateWithoutVacancyInput>
    connectOrCreate?: VacancyDetailCreateOrConnectWithoutVacancyInput
    connect?: VacancyDetailWhereUniqueInput
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type VacancyTranslationUpdateManyWithoutVacancyNestedInput = {
    create?: XOR<VacancyTranslationCreateWithoutVacancyInput, VacancyTranslationUncheckedCreateWithoutVacancyInput> | VacancyTranslationCreateWithoutVacancyInput[] | VacancyTranslationUncheckedCreateWithoutVacancyInput[]
    connectOrCreate?: VacancyTranslationCreateOrConnectWithoutVacancyInput | VacancyTranslationCreateOrConnectWithoutVacancyInput[]
    upsert?: VacancyTranslationUpsertWithWhereUniqueWithoutVacancyInput | VacancyTranslationUpsertWithWhereUniqueWithoutVacancyInput[]
    createMany?: VacancyTranslationCreateManyVacancyInputEnvelope
    set?: VacancyTranslationWhereUniqueInput | VacancyTranslationWhereUniqueInput[]
    disconnect?: VacancyTranslationWhereUniqueInput | VacancyTranslationWhereUniqueInput[]
    delete?: VacancyTranslationWhereUniqueInput | VacancyTranslationWhereUniqueInput[]
    connect?: VacancyTranslationWhereUniqueInput | VacancyTranslationWhereUniqueInput[]
    update?: VacancyTranslationUpdateWithWhereUniqueWithoutVacancyInput | VacancyTranslationUpdateWithWhereUniqueWithoutVacancyInput[]
    updateMany?: VacancyTranslationUpdateManyWithWhereWithoutVacancyInput | VacancyTranslationUpdateManyWithWhereWithoutVacancyInput[]
    deleteMany?: VacancyTranslationScalarWhereInput | VacancyTranslationScalarWhereInput[]
  }

  export type VacancyDetailUpdateOneWithoutVacancyNestedInput = {
    create?: XOR<VacancyDetailCreateWithoutVacancyInput, VacancyDetailUncheckedCreateWithoutVacancyInput>
    connectOrCreate?: VacancyDetailCreateOrConnectWithoutVacancyInput
    upsert?: VacancyDetailUpsertWithoutVacancyInput
    disconnect?: VacancyDetailWhereInput | boolean
    delete?: VacancyDetailWhereInput | boolean
    connect?: VacancyDetailWhereUniqueInput
    update?: XOR<XOR<VacancyDetailUpdateToOneWithWhereWithoutVacancyInput, VacancyDetailUpdateWithoutVacancyInput>, VacancyDetailUncheckedUpdateWithoutVacancyInput>
  }

  export type VacancyTranslationUncheckedUpdateManyWithoutVacancyNestedInput = {
    create?: XOR<VacancyTranslationCreateWithoutVacancyInput, VacancyTranslationUncheckedCreateWithoutVacancyInput> | VacancyTranslationCreateWithoutVacancyInput[] | VacancyTranslationUncheckedCreateWithoutVacancyInput[]
    connectOrCreate?: VacancyTranslationCreateOrConnectWithoutVacancyInput | VacancyTranslationCreateOrConnectWithoutVacancyInput[]
    upsert?: VacancyTranslationUpsertWithWhereUniqueWithoutVacancyInput | VacancyTranslationUpsertWithWhereUniqueWithoutVacancyInput[]
    createMany?: VacancyTranslationCreateManyVacancyInputEnvelope
    set?: VacancyTranslationWhereUniqueInput | VacancyTranslationWhereUniqueInput[]
    disconnect?: VacancyTranslationWhereUniqueInput | VacancyTranslationWhereUniqueInput[]
    delete?: VacancyTranslationWhereUniqueInput | VacancyTranslationWhereUniqueInput[]
    connect?: VacancyTranslationWhereUniqueInput | VacancyTranslationWhereUniqueInput[]
    update?: VacancyTranslationUpdateWithWhereUniqueWithoutVacancyInput | VacancyTranslationUpdateWithWhereUniqueWithoutVacancyInput[]
    updateMany?: VacancyTranslationUpdateManyWithWhereWithoutVacancyInput | VacancyTranslationUpdateManyWithWhereWithoutVacancyInput[]
    deleteMany?: VacancyTranslationScalarWhereInput | VacancyTranslationScalarWhereInput[]
  }

  export type VacancyDetailUncheckedUpdateOneWithoutVacancyNestedInput = {
    create?: XOR<VacancyDetailCreateWithoutVacancyInput, VacancyDetailUncheckedCreateWithoutVacancyInput>
    connectOrCreate?: VacancyDetailCreateOrConnectWithoutVacancyInput
    upsert?: VacancyDetailUpsertWithoutVacancyInput
    disconnect?: VacancyDetailWhereInput | boolean
    delete?: VacancyDetailWhereInput | boolean
    connect?: VacancyDetailWhereUniqueInput
    update?: XOR<XOR<VacancyDetailUpdateToOneWithWhereWithoutVacancyInput, VacancyDetailUpdateWithoutVacancyInput>, VacancyDetailUncheckedUpdateWithoutVacancyInput>
  }

  export type VacancyCreateNestedOneWithoutTranslationsInput = {
    create?: XOR<VacancyCreateWithoutTranslationsInput, VacancyUncheckedCreateWithoutTranslationsInput>
    connectOrCreate?: VacancyCreateOrConnectWithoutTranslationsInput
    connect?: VacancyWhereUniqueInput
  }

  export type VacancyUpdateOneRequiredWithoutTranslationsNestedInput = {
    create?: XOR<VacancyCreateWithoutTranslationsInput, VacancyUncheckedCreateWithoutTranslationsInput>
    connectOrCreate?: VacancyCreateOrConnectWithoutTranslationsInput
    upsert?: VacancyUpsertWithoutTranslationsInput
    connect?: VacancyWhereUniqueInput
    update?: XOR<XOR<VacancyUpdateToOneWithWhereWithoutTranslationsInput, VacancyUpdateWithoutTranslationsInput>, VacancyUncheckedUpdateWithoutTranslationsInput>
  }

  export type VacancyCreateNestedOneWithoutDetailInput = {
    create?: XOR<VacancyCreateWithoutDetailInput, VacancyUncheckedCreateWithoutDetailInput>
    connectOrCreate?: VacancyCreateOrConnectWithoutDetailInput
    connect?: VacancyWhereUniqueInput
  }

  export type VacancyDetailTranslationCreateNestedManyWithoutVacancyDetailInput = {
    create?: XOR<VacancyDetailTranslationCreateWithoutVacancyDetailInput, VacancyDetailTranslationUncheckedCreateWithoutVacancyDetailInput> | VacancyDetailTranslationCreateWithoutVacancyDetailInput[] | VacancyDetailTranslationUncheckedCreateWithoutVacancyDetailInput[]
    connectOrCreate?: VacancyDetailTranslationCreateOrConnectWithoutVacancyDetailInput | VacancyDetailTranslationCreateOrConnectWithoutVacancyDetailInput[]
    createMany?: VacancyDetailTranslationCreateManyVacancyDetailInputEnvelope
    connect?: VacancyDetailTranslationWhereUniqueInput | VacancyDetailTranslationWhereUniqueInput[]
  }

  export type VacancyDetailTranslationUncheckedCreateNestedManyWithoutVacancyDetailInput = {
    create?: XOR<VacancyDetailTranslationCreateWithoutVacancyDetailInput, VacancyDetailTranslationUncheckedCreateWithoutVacancyDetailInput> | VacancyDetailTranslationCreateWithoutVacancyDetailInput[] | VacancyDetailTranslationUncheckedCreateWithoutVacancyDetailInput[]
    connectOrCreate?: VacancyDetailTranslationCreateOrConnectWithoutVacancyDetailInput | VacancyDetailTranslationCreateOrConnectWithoutVacancyDetailInput[]
    createMany?: VacancyDetailTranslationCreateManyVacancyDetailInputEnvelope
    connect?: VacancyDetailTranslationWhereUniqueInput | VacancyDetailTranslationWhereUniqueInput[]
  }

  export type EnumEmploymentTypeFieldUpdateOperationsInput = {
    set?: $Enums.EmploymentType
  }

  export type EnumJobTypeFieldUpdateOperationsInput = {
    set?: $Enums.JobType
  }

  export type VacancyUpdateOneRequiredWithoutDetailNestedInput = {
    create?: XOR<VacancyCreateWithoutDetailInput, VacancyUncheckedCreateWithoutDetailInput>
    connectOrCreate?: VacancyCreateOrConnectWithoutDetailInput
    upsert?: VacancyUpsertWithoutDetailInput
    connect?: VacancyWhereUniqueInput
    update?: XOR<XOR<VacancyUpdateToOneWithWhereWithoutDetailInput, VacancyUpdateWithoutDetailInput>, VacancyUncheckedUpdateWithoutDetailInput>
  }

  export type VacancyDetailTranslationUpdateManyWithoutVacancyDetailNestedInput = {
    create?: XOR<VacancyDetailTranslationCreateWithoutVacancyDetailInput, VacancyDetailTranslationUncheckedCreateWithoutVacancyDetailInput> | VacancyDetailTranslationCreateWithoutVacancyDetailInput[] | VacancyDetailTranslationUncheckedCreateWithoutVacancyDetailInput[]
    connectOrCreate?: VacancyDetailTranslationCreateOrConnectWithoutVacancyDetailInput | VacancyDetailTranslationCreateOrConnectWithoutVacancyDetailInput[]
    upsert?: VacancyDetailTranslationUpsertWithWhereUniqueWithoutVacancyDetailInput | VacancyDetailTranslationUpsertWithWhereUniqueWithoutVacancyDetailInput[]
    createMany?: VacancyDetailTranslationCreateManyVacancyDetailInputEnvelope
    set?: VacancyDetailTranslationWhereUniqueInput | VacancyDetailTranslationWhereUniqueInput[]
    disconnect?: VacancyDetailTranslationWhereUniqueInput | VacancyDetailTranslationWhereUniqueInput[]
    delete?: VacancyDetailTranslationWhereUniqueInput | VacancyDetailTranslationWhereUniqueInput[]
    connect?: VacancyDetailTranslationWhereUniqueInput | VacancyDetailTranslationWhereUniqueInput[]
    update?: VacancyDetailTranslationUpdateWithWhereUniqueWithoutVacancyDetailInput | VacancyDetailTranslationUpdateWithWhereUniqueWithoutVacancyDetailInput[]
    updateMany?: VacancyDetailTranslationUpdateManyWithWhereWithoutVacancyDetailInput | VacancyDetailTranslationUpdateManyWithWhereWithoutVacancyDetailInput[]
    deleteMany?: VacancyDetailTranslationScalarWhereInput | VacancyDetailTranslationScalarWhereInput[]
  }

  export type VacancyDetailTranslationUncheckedUpdateManyWithoutVacancyDetailNestedInput = {
    create?: XOR<VacancyDetailTranslationCreateWithoutVacancyDetailInput, VacancyDetailTranslationUncheckedCreateWithoutVacancyDetailInput> | VacancyDetailTranslationCreateWithoutVacancyDetailInput[] | VacancyDetailTranslationUncheckedCreateWithoutVacancyDetailInput[]
    connectOrCreate?: VacancyDetailTranslationCreateOrConnectWithoutVacancyDetailInput | VacancyDetailTranslationCreateOrConnectWithoutVacancyDetailInput[]
    upsert?: VacancyDetailTranslationUpsertWithWhereUniqueWithoutVacancyDetailInput | VacancyDetailTranslationUpsertWithWhereUniqueWithoutVacancyDetailInput[]
    createMany?: VacancyDetailTranslationCreateManyVacancyDetailInputEnvelope
    set?: VacancyDetailTranslationWhereUniqueInput | VacancyDetailTranslationWhereUniqueInput[]
    disconnect?: VacancyDetailTranslationWhereUniqueInput | VacancyDetailTranslationWhereUniqueInput[]
    delete?: VacancyDetailTranslationWhereUniqueInput | VacancyDetailTranslationWhereUniqueInput[]
    connect?: VacancyDetailTranslationWhereUniqueInput | VacancyDetailTranslationWhereUniqueInput[]
    update?: VacancyDetailTranslationUpdateWithWhereUniqueWithoutVacancyDetailInput | VacancyDetailTranslationUpdateWithWhereUniqueWithoutVacancyDetailInput[]
    updateMany?: VacancyDetailTranslationUpdateManyWithWhereWithoutVacancyDetailInput | VacancyDetailTranslationUpdateManyWithWhereWithoutVacancyDetailInput[]
    deleteMany?: VacancyDetailTranslationScalarWhereInput | VacancyDetailTranslationScalarWhereInput[]
  }

  export type VacancyDetailCreateNestedOneWithoutTranslationsInput = {
    create?: XOR<VacancyDetailCreateWithoutTranslationsInput, VacancyDetailUncheckedCreateWithoutTranslationsInput>
    connectOrCreate?: VacancyDetailCreateOrConnectWithoutTranslationsInput
    connect?: VacancyDetailWhereUniqueInput
  }

  export type VacancyDetailUpdateOneRequiredWithoutTranslationsNestedInput = {
    create?: XOR<VacancyDetailCreateWithoutTranslationsInput, VacancyDetailUncheckedCreateWithoutTranslationsInput>
    connectOrCreate?: VacancyDetailCreateOrConnectWithoutTranslationsInput
    upsert?: VacancyDetailUpsertWithoutTranslationsInput
    connect?: VacancyDetailWhereUniqueInput
    update?: XOR<XOR<VacancyDetailUpdateToOneWithWhereWithoutTranslationsInput, VacancyDetailUpdateWithoutTranslationsInput>, VacancyDetailUncheckedUpdateWithoutTranslationsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumEmploymentTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | EnumEmploymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.EmploymentType[]
    notIn?: $Enums.EmploymentType[]
    not?: NestedEnumEmploymentTypeFilter<$PrismaModel> | $Enums.EmploymentType
  }

  export type NestedEnumJobTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.JobType | EnumJobTypeFieldRefInput<$PrismaModel>
    in?: $Enums.JobType[]
    notIn?: $Enums.JobType[]
    not?: NestedEnumJobTypeFilter<$PrismaModel> | $Enums.JobType
  }

  export type NestedEnumEmploymentTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.EmploymentType | EnumEmploymentTypeFieldRefInput<$PrismaModel>
    in?: $Enums.EmploymentType[]
    notIn?: $Enums.EmploymentType[]
    not?: NestedEnumEmploymentTypeWithAggregatesFilter<$PrismaModel> | $Enums.EmploymentType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumEmploymentTypeFilter<$PrismaModel>
    _max?: NestedEnumEmploymentTypeFilter<$PrismaModel>
  }

  export type NestedEnumJobTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.JobType | EnumJobTypeFieldRefInput<$PrismaModel>
    in?: $Enums.JobType[]
    notIn?: $Enums.JobType[]
    not?: NestedEnumJobTypeWithAggregatesFilter<$PrismaModel> | $Enums.JobType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumJobTypeFilter<$PrismaModel>
    _max?: NestedEnumJobTypeFilter<$PrismaModel>
  }

  export type VacancyTranslationCreateWithoutVacancyInput = {
    locale: string
    title: string
    jobDescription: string
    location: string
    createdAt?: Date | string
  }

  export type VacancyTranslationUncheckedCreateWithoutVacancyInput = {
    id?: number
    locale: string
    title: string
    jobDescription: string
    location: string
    createdAt?: Date | string
  }

  export type VacancyTranslationCreateOrConnectWithoutVacancyInput = {
    where: VacancyTranslationWhereUniqueInput
    create: XOR<VacancyTranslationCreateWithoutVacancyInput, VacancyTranslationUncheckedCreateWithoutVacancyInput>
  }

  export type VacancyTranslationCreateManyVacancyInputEnvelope = {
    data: VacancyTranslationCreateManyVacancyInput | VacancyTranslationCreateManyVacancyInput[]
  }

  export type VacancyDetailCreateWithoutVacancyInput = {
    employmentType: $Enums.EmploymentType
    jobType: $Enums.JobType
    translations?: VacancyDetailTranslationCreateNestedManyWithoutVacancyDetailInput
  }

  export type VacancyDetailUncheckedCreateWithoutVacancyInput = {
    id?: number
    employmentType: $Enums.EmploymentType
    jobType: $Enums.JobType
    translations?: VacancyDetailTranslationUncheckedCreateNestedManyWithoutVacancyDetailInput
  }

  export type VacancyDetailCreateOrConnectWithoutVacancyInput = {
    where: VacancyDetailWhereUniqueInput
    create: XOR<VacancyDetailCreateWithoutVacancyInput, VacancyDetailUncheckedCreateWithoutVacancyInput>
  }

  export type VacancyTranslationUpsertWithWhereUniqueWithoutVacancyInput = {
    where: VacancyTranslationWhereUniqueInput
    update: XOR<VacancyTranslationUpdateWithoutVacancyInput, VacancyTranslationUncheckedUpdateWithoutVacancyInput>
    create: XOR<VacancyTranslationCreateWithoutVacancyInput, VacancyTranslationUncheckedCreateWithoutVacancyInput>
  }

  export type VacancyTranslationUpdateWithWhereUniqueWithoutVacancyInput = {
    where: VacancyTranslationWhereUniqueInput
    data: XOR<VacancyTranslationUpdateWithoutVacancyInput, VacancyTranslationUncheckedUpdateWithoutVacancyInput>
  }

  export type VacancyTranslationUpdateManyWithWhereWithoutVacancyInput = {
    where: VacancyTranslationScalarWhereInput
    data: XOR<VacancyTranslationUpdateManyMutationInput, VacancyTranslationUncheckedUpdateManyWithoutVacancyInput>
  }

  export type VacancyTranslationScalarWhereInput = {
    AND?: VacancyTranslationScalarWhereInput | VacancyTranslationScalarWhereInput[]
    OR?: VacancyTranslationScalarWhereInput[]
    NOT?: VacancyTranslationScalarWhereInput | VacancyTranslationScalarWhereInput[]
    id?: IntFilter<"VacancyTranslation"> | number
    vacancyId?: IntFilter<"VacancyTranslation"> | number
    locale?: StringFilter<"VacancyTranslation"> | string
    title?: StringFilter<"VacancyTranslation"> | string
    jobDescription?: StringFilter<"VacancyTranslation"> | string
    location?: StringFilter<"VacancyTranslation"> | string
    createdAt?: DateTimeFilter<"VacancyTranslation"> | Date | string
  }

  export type VacancyDetailUpsertWithoutVacancyInput = {
    update: XOR<VacancyDetailUpdateWithoutVacancyInput, VacancyDetailUncheckedUpdateWithoutVacancyInput>
    create: XOR<VacancyDetailCreateWithoutVacancyInput, VacancyDetailUncheckedCreateWithoutVacancyInput>
    where?: VacancyDetailWhereInput
  }

  export type VacancyDetailUpdateToOneWithWhereWithoutVacancyInput = {
    where?: VacancyDetailWhereInput
    data: XOR<VacancyDetailUpdateWithoutVacancyInput, VacancyDetailUncheckedUpdateWithoutVacancyInput>
  }

  export type VacancyDetailUpdateWithoutVacancyInput = {
    employmentType?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    translations?: VacancyDetailTranslationUpdateManyWithoutVacancyDetailNestedInput
  }

  export type VacancyDetailUncheckedUpdateWithoutVacancyInput = {
    id?: IntFieldUpdateOperationsInput | number
    employmentType?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    translations?: VacancyDetailTranslationUncheckedUpdateManyWithoutVacancyDetailNestedInput
  }

  export type VacancyCreateWithoutTranslationsInput = {
    createdAt?: Date | string
    detail?: VacancyDetailCreateNestedOneWithoutVacancyInput
  }

  export type VacancyUncheckedCreateWithoutTranslationsInput = {
    id?: number
    createdAt?: Date | string
    detail?: VacancyDetailUncheckedCreateNestedOneWithoutVacancyInput
  }

  export type VacancyCreateOrConnectWithoutTranslationsInput = {
    where: VacancyWhereUniqueInput
    create: XOR<VacancyCreateWithoutTranslationsInput, VacancyUncheckedCreateWithoutTranslationsInput>
  }

  export type VacancyUpsertWithoutTranslationsInput = {
    update: XOR<VacancyUpdateWithoutTranslationsInput, VacancyUncheckedUpdateWithoutTranslationsInput>
    create: XOR<VacancyCreateWithoutTranslationsInput, VacancyUncheckedCreateWithoutTranslationsInput>
    where?: VacancyWhereInput
  }

  export type VacancyUpdateToOneWithWhereWithoutTranslationsInput = {
    where?: VacancyWhereInput
    data: XOR<VacancyUpdateWithoutTranslationsInput, VacancyUncheckedUpdateWithoutTranslationsInput>
  }

  export type VacancyUpdateWithoutTranslationsInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    detail?: VacancyDetailUpdateOneWithoutVacancyNestedInput
  }

  export type VacancyUncheckedUpdateWithoutTranslationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    detail?: VacancyDetailUncheckedUpdateOneWithoutVacancyNestedInput
  }

  export type VacancyCreateWithoutDetailInput = {
    createdAt?: Date | string
    translations?: VacancyTranslationCreateNestedManyWithoutVacancyInput
  }

  export type VacancyUncheckedCreateWithoutDetailInput = {
    id?: number
    createdAt?: Date | string
    translations?: VacancyTranslationUncheckedCreateNestedManyWithoutVacancyInput
  }

  export type VacancyCreateOrConnectWithoutDetailInput = {
    where: VacancyWhereUniqueInput
    create: XOR<VacancyCreateWithoutDetailInput, VacancyUncheckedCreateWithoutDetailInput>
  }

  export type VacancyDetailTranslationCreateWithoutVacancyDetailInput = {
    locale: string
    responsibilites: string
    requiredSkills: string
    createdAt?: Date | string
  }

  export type VacancyDetailTranslationUncheckedCreateWithoutVacancyDetailInput = {
    id?: number
    locale: string
    responsibilites: string
    requiredSkills: string
    createdAt?: Date | string
  }

  export type VacancyDetailTranslationCreateOrConnectWithoutVacancyDetailInput = {
    where: VacancyDetailTranslationWhereUniqueInput
    create: XOR<VacancyDetailTranslationCreateWithoutVacancyDetailInput, VacancyDetailTranslationUncheckedCreateWithoutVacancyDetailInput>
  }

  export type VacancyDetailTranslationCreateManyVacancyDetailInputEnvelope = {
    data: VacancyDetailTranslationCreateManyVacancyDetailInput | VacancyDetailTranslationCreateManyVacancyDetailInput[]
  }

  export type VacancyUpsertWithoutDetailInput = {
    update: XOR<VacancyUpdateWithoutDetailInput, VacancyUncheckedUpdateWithoutDetailInput>
    create: XOR<VacancyCreateWithoutDetailInput, VacancyUncheckedCreateWithoutDetailInput>
    where?: VacancyWhereInput
  }

  export type VacancyUpdateToOneWithWhereWithoutDetailInput = {
    where?: VacancyWhereInput
    data: XOR<VacancyUpdateWithoutDetailInput, VacancyUncheckedUpdateWithoutDetailInput>
  }

  export type VacancyUpdateWithoutDetailInput = {
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    translations?: VacancyTranslationUpdateManyWithoutVacancyNestedInput
  }

  export type VacancyUncheckedUpdateWithoutDetailInput = {
    id?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    translations?: VacancyTranslationUncheckedUpdateManyWithoutVacancyNestedInput
  }

  export type VacancyDetailTranslationUpsertWithWhereUniqueWithoutVacancyDetailInput = {
    where: VacancyDetailTranslationWhereUniqueInput
    update: XOR<VacancyDetailTranslationUpdateWithoutVacancyDetailInput, VacancyDetailTranslationUncheckedUpdateWithoutVacancyDetailInput>
    create: XOR<VacancyDetailTranslationCreateWithoutVacancyDetailInput, VacancyDetailTranslationUncheckedCreateWithoutVacancyDetailInput>
  }

  export type VacancyDetailTranslationUpdateWithWhereUniqueWithoutVacancyDetailInput = {
    where: VacancyDetailTranslationWhereUniqueInput
    data: XOR<VacancyDetailTranslationUpdateWithoutVacancyDetailInput, VacancyDetailTranslationUncheckedUpdateWithoutVacancyDetailInput>
  }

  export type VacancyDetailTranslationUpdateManyWithWhereWithoutVacancyDetailInput = {
    where: VacancyDetailTranslationScalarWhereInput
    data: XOR<VacancyDetailTranslationUpdateManyMutationInput, VacancyDetailTranslationUncheckedUpdateManyWithoutVacancyDetailInput>
  }

  export type VacancyDetailTranslationScalarWhereInput = {
    AND?: VacancyDetailTranslationScalarWhereInput | VacancyDetailTranslationScalarWhereInput[]
    OR?: VacancyDetailTranslationScalarWhereInput[]
    NOT?: VacancyDetailTranslationScalarWhereInput | VacancyDetailTranslationScalarWhereInput[]
    id?: IntFilter<"VacancyDetailTranslation"> | number
    vacancyDetailId?: IntFilter<"VacancyDetailTranslation"> | number
    locale?: StringFilter<"VacancyDetailTranslation"> | string
    responsibilites?: StringFilter<"VacancyDetailTranslation"> | string
    requiredSkills?: StringFilter<"VacancyDetailTranslation"> | string
    createdAt?: DateTimeFilter<"VacancyDetailTranslation"> | Date | string
  }

  export type VacancyDetailCreateWithoutTranslationsInput = {
    employmentType: $Enums.EmploymentType
    jobType: $Enums.JobType
    vacancy: VacancyCreateNestedOneWithoutDetailInput
  }

  export type VacancyDetailUncheckedCreateWithoutTranslationsInput = {
    id?: number
    employmentType: $Enums.EmploymentType
    jobType: $Enums.JobType
    vacancyId: number
  }

  export type VacancyDetailCreateOrConnectWithoutTranslationsInput = {
    where: VacancyDetailWhereUniqueInput
    create: XOR<VacancyDetailCreateWithoutTranslationsInput, VacancyDetailUncheckedCreateWithoutTranslationsInput>
  }

  export type VacancyDetailUpsertWithoutTranslationsInput = {
    update: XOR<VacancyDetailUpdateWithoutTranslationsInput, VacancyDetailUncheckedUpdateWithoutTranslationsInput>
    create: XOR<VacancyDetailCreateWithoutTranslationsInput, VacancyDetailUncheckedCreateWithoutTranslationsInput>
    where?: VacancyDetailWhereInput
  }

  export type VacancyDetailUpdateToOneWithWhereWithoutTranslationsInput = {
    where?: VacancyDetailWhereInput
    data: XOR<VacancyDetailUpdateWithoutTranslationsInput, VacancyDetailUncheckedUpdateWithoutTranslationsInput>
  }

  export type VacancyDetailUpdateWithoutTranslationsInput = {
    employmentType?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    vacancy?: VacancyUpdateOneRequiredWithoutDetailNestedInput
  }

  export type VacancyDetailUncheckedUpdateWithoutTranslationsInput = {
    id?: IntFieldUpdateOperationsInput | number
    employmentType?: EnumEmploymentTypeFieldUpdateOperationsInput | $Enums.EmploymentType
    jobType?: EnumJobTypeFieldUpdateOperationsInput | $Enums.JobType
    vacancyId?: IntFieldUpdateOperationsInput | number
  }

  export type VacancyTranslationCreateManyVacancyInput = {
    id?: number
    locale: string
    title: string
    jobDescription: string
    location: string
    createdAt?: Date | string
  }

  export type VacancyTranslationUpdateWithoutVacancyInput = {
    locale?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobDescription?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyTranslationUncheckedUpdateWithoutVacancyInput = {
    id?: IntFieldUpdateOperationsInput | number
    locale?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobDescription?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyTranslationUncheckedUpdateManyWithoutVacancyInput = {
    id?: IntFieldUpdateOperationsInput | number
    locale?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    jobDescription?: StringFieldUpdateOperationsInput | string
    location?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyDetailTranslationCreateManyVacancyDetailInput = {
    id?: number
    locale: string
    responsibilites: string
    requiredSkills: string
    createdAt?: Date | string
  }

  export type VacancyDetailTranslationUpdateWithoutVacancyDetailInput = {
    locale?: StringFieldUpdateOperationsInput | string
    responsibilites?: StringFieldUpdateOperationsInput | string
    requiredSkills?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyDetailTranslationUncheckedUpdateWithoutVacancyDetailInput = {
    id?: IntFieldUpdateOperationsInput | number
    locale?: StringFieldUpdateOperationsInput | string
    responsibilites?: StringFieldUpdateOperationsInput | string
    requiredSkills?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VacancyDetailTranslationUncheckedUpdateManyWithoutVacancyDetailInput = {
    id?: IntFieldUpdateOperationsInput | number
    locale?: StringFieldUpdateOperationsInput | string
    responsibilites?: StringFieldUpdateOperationsInput | string
    requiredSkills?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}