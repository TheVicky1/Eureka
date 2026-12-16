// The slide object model is the canonical contract from @eureka/dsl. The renderer
// no longer vendors its own copy; it re-exports the DSL types here so the public
// `@eureka/renderer/types` surface stays intact.
export * from '@eureka/dsl';
export * from './effects';
