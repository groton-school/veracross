import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'relationships:read';

export type ReadRelationship = ResponseData<operations, 'read_relationships'>;
export type ReadRelationshipExpanded = ResponseDataValuesExpanded<operations, 'read_relationships'>;

/** Read Relationships */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_relationships'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ReadRelationship | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_relationships'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ReadRelationshipExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_relationships'>): Promise<ReadRelationship|ReadRelationshipExpanded|undefined> {
  const { data: body, error } = await client().GET('/relationships/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving ReadRelationship',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_relationships'>(data, value_lists);
}