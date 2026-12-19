import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'exams.awarding_bodies:list';

export type AwardingBodyCollection = ResponseData<operations, 'list_exams_awarding_bodies'>;
export type AwardingBodyExpandedCollection = ResponseDataValuesExpanded<operations, 'list_exams_awarding_bodies'>;

/** List Exams: Awarding Bodies */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_awarding_bodies'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<AwardingBodyCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_awarding_bodies'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<AwardingBodyExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_exams_awarding_bodies'>): Promise<AwardingBodyCollection|AwardingBodyExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/exams/awarding_bodies', {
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
        `Error list of AwardingBody at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_exams_awarding_bodies'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as AwardingBodyCollection|AwardingBodyExpandedCollection;
}