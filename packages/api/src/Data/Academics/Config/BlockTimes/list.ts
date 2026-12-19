import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'academics.config.block_times:list';

export type ConfigurationBlockMeetingTimeCollection = ResponseData<operations, 'list_academics_configuration_block_meeting_times'>;
export type ConfigurationBlockMeetingTimeExpandedCollection = ResponseDataValuesExpanded<operations, 'list_academics_configuration_block_meeting_times'>;

/** List Academics: Configuration - Block Meeting Times */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_configuration_block_meeting_times'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<ConfigurationBlockMeetingTimeCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_configuration_block_meeting_times'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<ConfigurationBlockMeetingTimeExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_academics_configuration_block_meeting_times'>): Promise<ConfigurationBlockMeetingTimeCollection|ConfigurationBlockMeetingTimeExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/academics/config/block_times', {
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
        `Error list of ConfigurationBlockMeetingTime at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_academics_configuration_block_meeting_times'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as ConfigurationBlockMeetingTimeCollection|ConfigurationBlockMeetingTimeExpandedCollection;
}