import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'behavior_incident_types:list';

export type ListBehaviorIncidentTypeCollection = ResponseData<operations, 'list_behavior_incident_types'>;
export type ListBehaviorIncidentTypeExpandedCollection = ResponseDataValuesExpanded<operations, 'list_behavior_incident_types'>;

/** List Behavior Incident Types */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_behavior_incident_types'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ListBehaviorIncidentTypeCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_behavior_incident_types'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ListBehaviorIncidentTypeExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_behavior_incident_types'>): Promise<ListBehaviorIncidentTypeCollection|ListBehaviorIncidentTypeExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/behavior_incident_types', {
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
        `Error list of ListBehaviorIncidentType at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_behavior_incident_types'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ListBehaviorIncidentTypeCollection|ListBehaviorIncidentTypeExpandedCollection;
}