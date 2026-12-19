import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'admission.applications.checklists:list';

export type ApplicationChecklistCollection = ResponseData<operations, 'list_admission_application_checklists'>;
export type ApplicationChecklistExpandedCollection = ResponseDataValuesExpanded<operations, 'list_admission_application_checklists'>;

/** List Admission: Application Checklists */
export async function list({ 
  application_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_application_checklists'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ApplicationChecklistCollection>;
export async function list({ 
  application_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_application_checklists'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ApplicationChecklistExpandedCollection>;
export async function list({ 
  application_id, 
  header,
  ...rest
}: EndpointOptions<operations, 'list_admission_application_checklists'>): Promise<ApplicationChecklistCollection|ApplicationChecklistExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/admission/applications/{application_id}/checklists', {
      params: {
        path : { application_id,  },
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
        `Error list of ApplicationChecklist at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_admission_application_checklists'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ApplicationChecklistCollection|ApplicationChecklistExpandedCollection;
}