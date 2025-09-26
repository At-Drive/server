import { searchByKey ,outputData} from "../helpers/utility.js";

const PaginatePlugin = async (schema) => {
  schema.statics.paginate = async function ({
    pipeline = [],
    project = {},
    queryParams,
    searchKey = []
  }) {
    const {
      search = null,
      page = 1,
      pageSize = 10,
      column = "createdAt",
      direction = -1,
      isPagination = 'TRUE'
    } = queryParams;
    let match = await searchByKey(searchKey, search);
    let skip = Math.max(0, page - 1) * pageSize;
    let pagination = [{ $skip: +skip }, { $limit: +pageSize }];
    let rows = await this.aggregate([
      ...pipeline,
      { $match: match },
      ...(Object.keys(project).length ? [{ $project: project }] : []),
      { $sort: { [column]: +direction } },
      {
        $facet: {
          count: [{ $count: "total" }],
          data: isPagination == 'TRUE' ? pagination : [],
        },
      },
    ]);
    return outputData(rows);
  };
};
export default PaginatePlugin;
