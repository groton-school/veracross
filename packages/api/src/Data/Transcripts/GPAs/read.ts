import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {
  expandValues,
  ResponseData,
  ResponseDataValuesExpanded
} from '#types/ResponseBody.js'

export const READ_SCOPE = 'transcripts.gpas:read';

export type GpA =
  | ResponseData<operations, 'read_transcripts_gpas'>
  | ResponseDataValuesExpanded<operations, 'read_transcripts_gpas'>;

/** Read Transcripts: GPAs */
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transcripts_gpas'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ResponseData<operations, 'read_transcripts_gpas'> | undefined>;
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transcripts_gpas'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ResponseDataValuesExpanded<operations, 'read_transcripts_gpas'> | undefined>;
export async function read({ 
  person_id, 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_transcripts_gpas'>): Promise<GpA | undefined> {
  const { data: body, error } = await client().GET('/transcripts/{person_id}/gpas/{id}', {
    params: { path: { person_id, id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving GpA',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_transcripts_gpas'>(data, value_lists);
}