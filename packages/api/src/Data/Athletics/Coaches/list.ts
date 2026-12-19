import { client, defaults } from '#Data/client.js';
import { RequestError } from '#errors/RequestError.js';
import { operations } from '#spec/Data-API.js';
import { EndpointOptions } from '#types/EndpointOptions.js';
import {  ResponseData } from '#types/ResponseData.js';
import {
  expandValues,
  ResponseDataValuesExpanded
} from '#types/ResponseValueLists.js'

export const LIST_SCOPE = 'athletics.coaches:list';

export type TeamCoachCollection = ResponseData<operations, 'list_athletics_team_coaches'>;
export type TeamCoachExpandedCollection = ResponseDataValuesExpanded<operations, 'list_athletics_team_coaches'>;

/** List Athletics: Team - Coaches */
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_athletics_team_coaches'> & {
  header?: never | undefined | { 'X-API-Value-Lists': never | undefined };
}): Promise<TeamCoachCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_athletics_team_coaches'> & {
  header: { 'X-API-Value-Lists': 'include' };
}): Promise<TeamCoachExpandedCollection>;
export async function list({ 
  header,
  ...rest
}: EndpointOptions<operations, 'list_athletics_team_coaches'>): Promise<TeamCoachCollection|TeamCoachExpandedCollection> {
  const collection = [];
  let page = !!header && header['X-Page-Number'] ?
    header['X-Page-Number'] :
    1;
  const page_size = !!header && header['X-Page-Size'] ?
    header['X-Page-Size'] :
    defaults().DEFAULT_PAGE_SIZE;
  let done: boolean;
  do {
    const { data: body, error } = await client().GET('/athletics/coaches/', {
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
        `Error list of TeamCoach at page ${page}`,
        {
          component: LIST_SCOPE,
          cause: error
        }
      );
    }
    const { data, value_lists } = body;
    collection.push(...expandValues<operations, 'list_athletics_team_coaches'>(
      data,
      value_lists
    ));
    page++;
    done = data.length < page_size;
  } while (!done);
  return collection as TeamCoachCollection|TeamCoachExpandedCollection;
}