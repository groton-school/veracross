import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'exams.entries:read';

export type Entry = ResponseData<operations, 'read_exams_entries'>;
export type EntryExpanded = ResponseDataValuesExpanded<operations, 'read_exams_entries'>;

/** Read Exams: Entries */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_entries'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Entry | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_entries'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<EntryExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_entries'>): Promise<Entry|EntryExpanded|undefined> {
  const { data: body, error } = await client().GET('/exams/entries/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Entry',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_exams_entries'>(data, value_lists);
}