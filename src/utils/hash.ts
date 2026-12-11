import type { HashedEntity } from "@mat3ra/code/dist/js/entity/mixins/HashedEntityMixin";

/**
 * Stores the calculated hash on an entity built here. Its `hash` getter throws while unset, and
 * React 19's dev build reads every getter of a changed prop.
 */
export function setCalculatedHash<Entity extends HashedEntity>(entity: Entity): Entity {
    entity.hash = entity.calculateHash();
    return entity;
}
