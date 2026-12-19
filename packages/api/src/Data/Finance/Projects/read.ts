import { client } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const READ_SCOPE = 'finance.projects:read';

export type Project = ResponseData<operations, 'read_finance_projects'>;
export type ProjectExpanded = ResponseDataValuesExpanded<operations, 'read_finance_projects'>;

/** Read Finance: Projects */
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_projects'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<Project | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_projects'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ProjectExpanded | undefined>;
export async function read({ 
  id, 
  ...rest
}: EndpointOptions<operations, 'read_finance_projects'>): Promise<Project|ProjectExpanded|undefined> {
  const { data: body, error } = await client().GET('/finance/projects/{id}', {
    params: { path: { id,  }, ...rest }
  });
  if (error) {
    throw new RequestError(
      'Error retrieving Project',
      {
        component: READ_SCOPE,
        cause: error
      }
    );
  }
  const { data, value_lists } = body;
  return expandValues<operations, 'read_finance_projects'>(data, value_lists);
}