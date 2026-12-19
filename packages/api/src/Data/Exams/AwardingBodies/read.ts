import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'exams.awarding_bodies:read';

export type AwardingBody = ResponseData<operations, 'read_exams_awarding_bodies'>;
export type AwardingBodyExpanded = ResponseDataValuesExpanded<operations, 'read_exams_awarding_bodies'>;

/** Read Exams: Awarding Bodies */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_awarding_bodies'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<AwardingBody | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_awarding_bodies'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<AwardingBodyExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_exams_awarding_bodies'>): Promise<AwardingBody|AwardingBodyExpanded|undefined> {
  const { data: body, error } = await client().GET('/exams/awarding_bodies/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving AwardingBody',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_exams_awarding_bodies'>(data, value_lists);
}