import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'health.all_patients.conditions:list';

export type AllPatientsConditionCollection = ResponseData<operations, 'list_health_all_patients_conditions'>;
export type AllPatientsConditionExpandedCollection = ResponseDataValuesExpanded<operations, 'list_health_all_patients_conditions'>;

/** List Health: All Patients Conditions */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_health_all_patients_conditions'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<AllPatientsConditionCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_health_all_patients_conditions'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<AllPatientsConditionExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_health_all_patients_conditions'>): Promise<AllPatientsConditionCollection|AllPatientsConditionExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/health/all_patients/conditions', {
      params: {
                header: {
          ...header,
          'X-Page-Number': page,
          'X-Page-Size': page_size
        },
        ...rest
      }
    });
    if (error) {
      throw new RequestError(
        `Error list of AllPatientsCondition at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_health_all_patients_conditions'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as AllPatientsConditionCollection|AllPatientsConditionExpandedCollection;
}