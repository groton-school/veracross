import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'academics.rooms:read';

export type Room = ResponseData<operations, 'read_academics_rooms'>;
export type RoomExpanded = ResponseDataValuesExpanded<operations, 'read_academics_rooms'>;

/** Read Academics: Rooms */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rooms'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Room | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rooms'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<RoomExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_academics_rooms'>): Promise<Room|RoomExpanded|undefined> {
  const { data: body, error } = await client().GET('/academics/rooms/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Room',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_academics_rooms'>(data, value_lists);
}